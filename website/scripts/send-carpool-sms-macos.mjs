#!/usr/bin/env node
/**
 * 송캠프 카풀 안내 문자를 macOS 메시지 앱으로 보낸다.
 *
 * - 기본은 미리보기만 하고, 실제 전송은 --send 를 붙여야 한다.
 * - 기본 간격은 180초(3분)로 한 명씩 보낸다.
 * - 보낸 번호는 .sms/sent.json 에 기록해 다시 실행해도 중복 발송하지 않는다.
 * - CSV와 발송 기록에는 개인정보가 있으므로 커밋하지 않는다(.gitignore 처리).
 *
 * 사용:
 *   node scripts/send-carpool-sms-macos.mjs --csv ~/Downloads/songcamp-carpool-notice-2027-01-01.csv
 *   node scripts/send-carpool-sms-macos.mjs --csv ~/Downloads/songcamp-carpool-notice-2027-01-01.csv --send
 *
 * 본인 번호로 먼저 확인:
 *   node scripts/send-carpool-sms-macos.mjs --csv <csv> --test-phone 010-0000-0000 --send
 */
import { execFile } from "node:child_process";
import { promises as fs } from "node:fs";
import path from "node:path";
import process from "node:process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const DEFAULT_INTERVAL_SECONDS = 180;

export const MESSAGE = `[풍천리 송캠프] 카풀 좌석 신청을 열었습니다.
1월 9일(토) 오전 10시, 연신내역 또는 광화문 향린교회 앞 출발입니다.
아래 페이지에서 차량과 좌석을 골라 신청해주세요. 송캠프 신청에 등록한 휴대폰 번호로 신청할 수 있습니다.

https://pungcheonri.vercel.app/songcamp/carpool

좌석 변경·문의: https://open.kakao.com/o/gOmnoUHi`;

const APPLESCRIPT = `
on run argv
  set targetPhone to item 1 of argv
  set targetText to item 2 of argv
  tell application "Messages"
    set targetAccount to missing value
    repeat with acct in accounts
      try
        if service type of acct is SMS then
          set targetAccount to acct
          exit repeat
        end if
      end try
    end repeat
    if targetAccount is missing value then
      error "SMS 계정을 찾지 못했습니다. 아이폰의 문자 메시지 전달을 켜주세요."
    end if
    set targetParticipant to participant targetPhone of targetAccount
    send targetText to targetParticipant
  end tell
end run
`;

function usage() {
  return `사용법:
  node scripts/send-carpool-sms-macos.mjs --csv <대상자.csv> [--send] [옵션]

옵션:
  --send                    실제로 메시지 앱에서 발송 (없으면 미리보기만)
  --interval-seconds <초>   발송 간격, 기본값 ${DEFAULT_INTERVAL_SECONDS}초(3분)
  --log <경로>              발송 기록 JSON 경로, 기본값 .sms/sent.json
  --test-phone <번호>       한 번호로만 테스트 발송 (기록에 남기지 않음)
  --help                    이 도움말`;
}

function parseArgs(argv) {
  const options = {
    csv: null,
    send: false,
    intervalSeconds: DEFAULT_INTERVAL_SECONDS,
    log: path.resolve(process.cwd(), ".sms", "sent.json"),
    testPhone: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      console.log(usage());
      process.exit(0);
    } else if (arg === "--send") {
      options.send = true;
    } else if (arg === "--csv") {
      const value = argv[i + 1];
      if (!value) throw new Error("--csv 뒤에 CSV 파일 경로를 적어주세요.");
      options.csv = value;
      i += 1;
    } else if (arg === "--interval-seconds") {
      const value = argv[i + 1];
      const parsed = Number(value);
      if (!Number.isInteger(parsed) || parsed < 0) {
        throw new Error("--interval-seconds 는 0 이상의 정수로 적어주세요.");
      }
      options.intervalSeconds = parsed;
      i += 1;
    } else if (arg === "--log") {
      const value = argv[i + 1];
      if (!value) throw new Error("--log 뒤에 기록 파일 경로를 적어주세요.");
      options.log = path.resolve(value);
      i += 1;
    } else if (arg === "--test-phone") {
      const value = argv[i + 1];
      if (!value) throw new Error("--test-phone 뒤에 테스트 번호를 적어주세요.");
      options.testPhone = value;
      i += 1;
    } else {
      throw new Error(`알 수 없는 옵션입니다: ${arg}`);
    }
  }

  if (!options.csv) throw new Error("--csv <대상자.csv> 가 필요합니다.");
  return options;
}

/** 따옴표·줄바꿈을 처리하는 간단한 CSV 파서 (UTF-8 BOM 포함). */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const source = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (inQuotes) {
      if (ch === '"') {
        if (source[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (ch === "\r") {
      if (source[i + 1] === "\n") i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((cells) => cells.some((cell) => cell.trim().length > 0));
}

function normalizeMobile(raw) {
  let digits = String(raw ?? "").normalize("NFKC").replace(/\D/g, "");
  if (digits.startsWith("82")) digits = `0${digits.slice(2).replace(/^0/, "")}`;
  return /^01[016789]\d{7,8}$/.test(digits) ? digits : null;
}

function formatPhone(digits) {
  return digits.length === 11
    ? `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`
    : `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function toE164(digits) {
  return `+82${digits.slice(1)}`;
}

async function loadRecipients(csvPath) {
  const text = await fs.readFile(csvPath, "utf8");
  const rows = parseCsv(text);
  if (rows.length < 1) throw new Error("CSV가 비어 있습니다.");

  const header = rows[0].map((cell) => cell.trim());
  const nameIndex = header.findIndex((cell) => cell === "이름" || cell.toLowerCase() === "name");
  const phoneIndex = header.findIndex((cell) => cell === "연락처" || cell.toLowerCase() === "phone");
  const localeIndex = header.findIndex((cell) => cell === "언어" || cell.toLowerCase() === "locale");
  if (nameIndex < 0 || phoneIndex < 0) {
    throw new Error("CSV에 '이름'과 '연락처' 열이 필요합니다.");
  }

  const recipients = [];
  const invalid = [];
  const seen = new Set();
  let duplicates = 0;

  for (const row of rows.slice(1)) {
    const name = (row[nameIndex] ?? "").trim();
    const rawPhone = (row[phoneIndex] ?? "").trim();
    const phone = normalizeMobile(rawPhone);
    if (!phone) {
      invalid.push({ name, rawPhone });
      continue;
    }
    if (seen.has(phone)) {
      duplicates += 1;
      continue;
    }
    seen.add(phone);
    recipients.push({
      name: name || "이름 없음",
      phone,
      phoneDisplay: formatPhone(phone),
      e164: toE164(phone),
      locale: localeIndex >= 0 ? (row[localeIndex] ?? "").trim() : "",
    });
  }

  return { recipients, invalid, duplicates };
}

async function loadSentLog(logPath) {
  try {
    const parsed = JSON.parse(await fs.readFile(logPath, "utf8"));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    if (error?.code === "ENOENT") return {};
    throw new Error(`발송 기록을 읽지 못했습니다: ${error.message}`);
  }
}

async function saveSentLog(logPath, log) {
  await fs.mkdir(path.dirname(logPath), { recursive: true });
  const tempPath = `${logPath}.tmp`;
  await fs.writeFile(tempPath, JSON.stringify(log, null, 2), { mode: 0o600 });
  await fs.rename(tempPath, logPath);
}

async function sendSms(e164Phone, text) {
  try {
    await execFileAsync("/usr/bin/osascript", ["-e", APPLESCRIPT, e164Phone, text], {
      // 첫 실행 때 macOS 자동화 허용 창을 기다릴 수 있도록 넉넉히 둔다.
      timeout: 15 * 60_000,
      maxBuffer: 1024 * 1024,
    });
  } catch (error) {
    const detail = String(error?.stderr || error?.message || error).trim();
    throw new Error(detail);
  }
}

function formatDuration(seconds) {
  if (seconds % 60 === 0) return `${seconds / 60}분`;
  return `${seconds}초`;
}

async function sleepWithProgress(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const remaining = end - Date.now();
    await new Promise((resolve) => setTimeout(resolve, Math.min(remaining, 60_000)));
    const left = Math.ceil((end - Date.now()) / 1000);
    if (left > 0) console.log(`  대기 중… 남은 시간 ${left}초`);
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const log = await loadSentLog(options.log);

  let recipients;
  let invalid = [];
  let duplicates = 0;
  let testMode = false;

  if (options.testPhone) {
    const phone = normalizeMobile(options.testPhone);
    if (!phone) throw new Error("--test-phone 번호가 휴대폰 형식이 아닙니다.");
    recipients = [
      {
        name: "테스트",
        phone,
        phoneDisplay: formatPhone(phone),
        e164: toE164(phone),
        locale: "",
      },
    ];
    testMode = true;
  } else {
    const loaded = await loadRecipients(options.csv);
    recipients = loaded.recipients;
    invalid = loaded.invalid;
    duplicates = loaded.duplicates;
  }

  const pending = testMode
    ? recipients
    : recipients.filter((recipient) => !log[recipient.phone]);
  const alreadySent = recipients.length - pending.length;

  console.log(`전체 ${recipients.length}명 · 이미 발송 ${alreadySent}명 · 이번 발송 ${pending.length}명`);
  console.log(`발송 간격: ${formatDuration(options.intervalSeconds)} (${options.intervalSeconds}초)`);
  if (duplicates > 0) console.log(`CSV 내 중복 번호 ${duplicates}건은 한 번만 포함했습니다.`);
  if (invalid.length > 0) {
    console.log(`휴대폰 형식이 아니어 건너뛴 항목 ${invalid.length}건:`);
    for (const item of invalid) console.log(`  - ${item.name || "이름 없음"} · ${item.rawPhone}`);
  }
  if (pending.length > 0) {
    console.log("\n대상:");
    pending.forEach((recipient, index) => {
      const locale = recipient.locale ? ` · ${recipient.locale}` : "";
      console.log(`  ${index + 1}. ${recipient.name} · ${recipient.phoneDisplay}${locale}`);
    });
  }

  if (!options.send) {
    console.log("\n미리보기입니다. 실제 발송은 --send 옵션을 붙여 다시 실행하세요.");
    return;
  }

  if (process.platform !== "darwin") {
    throw new Error("이 스크립트는 macOS에서만 실행할 수 있습니다.");
  }
  if (pending.length === 0) {
    console.log("\n새로 보낼 대상이 없습니다.");
    return;
  }

  for (let i = 0; i < pending.length; i += 1) {
    const recipient = pending[i];
    process.stdout.write(
      `[${i + 1}/${pending.length}] ${recipient.name} · ${recipient.phoneDisplay} 전송 중… `,
    );
    try {
      await sendSms(recipient.e164, MESSAGE);
    } catch (error) {
      console.log("실패");
      throw new Error(
        `메시지 앱 전송 실패: ${error.message}\n` +
          "메시지 앱에서 실제 발송 여부를 확인한 뒤 다시 실행해주세요.",
      );
    }
    console.log("전송 완료");

    if (!testMode) {
      log[recipient.phone] = {
        sentAt: new Date().toISOString(),
        name: recipient.name,
      };
      await saveSentLog(options.log, log);
    }

    if (i < pending.length - 1) {
      console.log(`다음 발송까지 ${formatDuration(options.intervalSeconds)} 대기합니다.`);
      await sleepWithProgress(options.intervalSeconds * 1000);
    }
  }

  console.log(`\n완료: ${pending.length}명에게 발송했습니다.`);
  if (testMode) {
    console.log("테스트 발송은 발송 기록에 남기지 않았습니다.");
  }
}

main().catch((error) => {
  console.error(`\n오류: ${error.message}`);
  process.exitCode = 1;
});
