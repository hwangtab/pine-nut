import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function read(path) {
  return readFileSync(join(root, path), "utf8");
}

/**
 * `source[fromIndex]` 이후 첫 `{`부터 짝이 맞는 `}`까지의 블록을 돌려준다.
 */
function extractBlockAfter(source, fromIndex) {
  const open = source.indexOf("{", fromIndex);
  if (open === -1) return null;
  let depth = 0;
  for (let i = open; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(open, i + 1);
    }
  }
  return null;
}

const privacyPagePath = "src/app/privacy/page.tsx";
const privacySectionsPath = "src/app/privacy/PrivacySectionsClient.tsx";
const formCopyPath = "src/components/petition/copy/form.ts";
const validationPath = "src/lib/signatures/api/validation.ts";
const wallPath = "src/lib/signatures/api/wall.ts";
const storePath = "src/lib/signatures/api/store.ts";
const requestPath = "src/lib/signatures/api/request.ts";
const wallComponentPath = "src/components/petition/SignatureWall.tsx";
const migrationPath = "supabase/migrations/20260828000000_solidarity_signatures.sql";
const enPrivacyPagePath = "src/app/en/privacy/page.tsx";
const enPrivacySectionsPath = "src/app/en/privacy/EnglishPrivacySectionsClient.tsx";

const privacySource = read(privacyPagePath);
const sectionsSource = read(privacySectionsPath);
const enPrivacySource = read(enPrivacyPagePath);
const enSectionsSource = read(enPrivacySectionsPath);
const formCopySource = read(formCopyPath);
const validationSource = read(validationPath);
const wallSource = read(wallPath);
const storeSource = read(storePath);
const requestSource = read(requestPath);
const wallComponentSource = read(wallComponentPath);
const migrationSource = read(migrationPath);

function extractDefaultValue(source, contentKey, fileLabel = privacyPagePath) {
  const keyIndex = source.indexOf(`contentKey="${contentKey}"`);
  assert(keyIndex !== -1, `${fileLabel} must declare an EditableText/EditableRichText with contentKey="${contentKey}".`);
  const match = source.slice(keyIndex).match(/defaultValue="((?:[^"\\]|\\.)*)"/);
  assert(match, `${fileLabel}'s contentKey="${contentKey}" must carry a defaultValue="…" string.`);
  return match[1];
}

// ---------------------------------------------------------------------------
// 1. 최종 수정일 — 이번 개편일로 갱신됐는가.
// ---------------------------------------------------------------------------
const subtitle = extractDefaultValue(privacySource, "privacy.header.subtitle");
assert(
  subtitle.includes("2027년 1월"),
  `privacy.header.subtitle must reflect the 2027-01 carpool/performance revision date, found: "${subtitle}".`,
);
assert(
  !subtitle.includes("2026년 3월") && !subtitle.includes("2026년 12월"),
  "privacy.header.subtitle must not show a stale revision date.",
);

// ---------------------------------------------------------------------------
// 2. 수집 항목 — 연대서명 폼 7필드가 전부 반영됐는가 (validation.ts 대조).
// ---------------------------------------------------------------------------
const signupContent = extractDefaultValue(privacySource, "privacy.section1.signupContent");
for (const term of ["이름", "거주 지역", "소속", "이메일", "제안 한마디", "공개"]) {
  assert(
    signupContent.includes(term),
    `privacy.section1.signupContent must mention "${term}" — it is a field the /petition form collects (see ${validationPath}).`,
  );
}
assert(
  !signupContent.includes("응원 메시지"),
  "privacy.section1.signupContent must not keep the pre-solidarity-petition copy (\"응원 메시지\") — the form has 7 fields now, not 3.",
);
// 이메일은 검증기에서 선택 필드다 — validation.ts는 emailText가 있을 때만 형식을 검사하고
// 없다고 거부하지 않는다. 방침 문구도 이메일을 "(선택)"으로 표시해야 한다.
assert(
  /if\s*\(emailText\s*&&\s*!EMAIL_PATTERN\.test\(emailText\)\)/.test(validationSource),
  `${validationPath} must only validate email format when provided (email stays optional) — this check's premise depends on it.`,
);
assert(
  /이메일[^가-힣]{0,4}\(선택\)|이메일 주소\(선택\)/.test(signupContent),
  'privacy.section1.signupContent must mark 이메일 as "(선택)" — email is optional per validation.ts.',
);
// 만 14세 확인 사실.
assert(
  signupContent.includes("만 14세"),
  "privacy.section1.signupContent must state the 만 14세 이상 확인 requirement.",
);
assert(
  /만 14세 이상/.test(formCopySource),
  `${formCopyPath} must still require 만 14세 이상 — this check's premise depends on it.`,
);

// ---------------------------------------------------------------------------
// 3. 서명자 명단 공개 — wall.ts의 실제 필터·노출 필드와 일치하는가.
// ---------------------------------------------------------------------------
const wallContent = extractDefaultValue(privacySource, "privacy.section1.wallContent");
assert(
  wallContent.includes("/petition"),
  "privacy.section1.wallContent must name the /petition page where the wall is shown.",
);
assert(
  /\.eq\("name_public",\s*true\)/.test(wallSource),
  `${wallPath} must filter the wall query on .eq("name_public", true) — this check's claim that only public-opt-in signatures appear depends on it.`,
);
assert(
  wallContent.includes("공개에 동의") || wallContent.includes("이름 공개에 동의"),
  "privacy.section1.wallContent must state that only name-public-consenting signers appear on the wall.",
);
assert(
  wallContent.includes("총 서명 수"),
  "privacy.section1.wallContent must state that non-public signatures still count toward the total signature count.",
);
// fetchSignatureSummary는 name_public으로 필터링하지 않는다 — 비공개 서명도 총계에 포함된다는
// 방침 문구의 전제.
const summaryFnStart = storeSource.indexOf("export async function fetchSignatureSummary");
assert(summaryFnStart !== -1, `${storePath} must define fetchSignatureSummary.`);
const summaryBody = extractBlockAfter(storeSource, summaryFnStart);
assert(summaryBody, `${storePath}'s fetchSignatureSummary must have a body.`);
assert(
  !summaryBody.includes("name_public"),
  `${storePath}'s fetchSignatureSummary must not filter on name_public — this check's claim that non-public signatures still count depends on it.`,
);
// 명단 벽은 시·도와 시·군·구를 모두 노출한다(SignatureWall.tsx: {entry.regionTop} {entry.regionSub}).
// 방침이 "시·도"만 공개된다고 축소해 쓰면 실제 노출 범위와 어긋난다.
assert(
  /\{entry\.regionTop\}\s*\{entry\.regionSub\}/.test(wallComponentSource),
  `${wallComponentPath} must render both regionTop and regionSub on the wall — this check's claim that both are disclosed depends on it.`,
);
assert(
  wallContent.includes("시·도") && wallContent.includes("시·군·구"),
  'privacy.section1.wallContent must disclose both 시·도 and 시·군·구 are shown on the wall — not just 시·도 (SignatureWall.tsx renders regionTop AND regionSub).',
);
// 노출되지 않는 항목(이메일·소속·접속 정보)이 실제로 wall.ts 응답에 없는지 —
// WallEntry는 name/regionTop/regionSub/createdAt/message 다섯 필드만 갖는다.
// message는 2026-08-31에 비공개→공개로 바뀐 유일한 항목이고, 그 대신 아래에서
// 국·영문 고지가 그 사실을 열거하는지 양성 단언한다.
assert(
  /export interface WallEntry \{[\s\S]*?\n\}/.test(wallSource),
  `${wallPath} must declare an exported WallEntry interface.`,
);
const wallEntryBody = wallSource.match(/export interface WallEntry \{([\s\S]*?)\n\}/)[1];
const wallEntryFields = [...wallEntryBody.matchAll(/^\s*(\w+)\s*[?:]/gm)].map((m) => m[1]);
const allowedWallEntryFields = new Set(["name", "regionTop", "regionSub", "createdAt", "message"]);
for (const field of wallEntryFields) {
  assert(
    allowedWallEntryFields.has(field),
    `${wallPath}'s WallEntry must stay limited to {name, regionTop, regionSub, createdAt, message} — found "${field}", and this check's claim that email/affiliation/ip are never exposed on the wall depends on it.`,
  );
}

// 제안 한마디는 이제 공개된다. 전제(벽이 실제로 렌더한다)와 국·영문 고지 두
// 벌을 한 묶음으로 못박아, 렌더만 되돌리거나 고지만 되돌리는 반쪽 드리프트를
// 막는다 — 3절이 날짜에 대해 세운 것과 같은 규칙이다.
assert(
  /\{entry\.message\}/.test(wallComponentSource),
  `${wallComponentPath} must render {entry.message} — the notices' claim that the 제안 한마디 is published depends on it.`,
);
assert(
  wallContent.includes("제안 한마디"),
  "privacy.section1.wallContent must disclose that the 제안 한마디 is published on the wall — SignatureWall.tsx renders it, so an enumerated notice that omits it is factually wrong.",
);
assert(
  !/제안 한마디[^.]{0,40}공개되지 않/.test(wallContent),
  "privacy.section1.wallContent must no longer claim the 제안 한마디 is never published — the wall now shows it.",
);
// 명단 벽은 이름·지역만이 아니라 **서명한 날짜**도 공개한다(SignatureWall.tsx의
// <time dateTime={entry.createdAt}>). 세 고지(폼 namePublicNote·국문 방침·영문
// 방침)가 모두 "이름과 지역"만 열거하면, 열거형 고지가 사실과 어긋나 고지 전체의
// 신뢰가 깨진다. 벽이 날짜를 렌더한다는 전제와 세 고지의 날짜 언급을 함께 못박아
// 어느 한쪽만 바뀌는 드리프트를 막는다.
assert(
  /<time dateTime=\{entry\.createdAt\}>/.test(wallComponentSource),
  `${wallComponentPath} must render <time dateTime={entry.createdAt}> — the three notices' claim that the signing date is published depends on it (see check-signature-wall.mjs, which also requires this element).`,
);
assert(
  wallContent.includes("서명한 날짜"),
  "privacy.section1.wallContent must disclose that the signing date is published on the wall — SignatureWall.tsx renders <time dateTime={entry.createdAt}>, so an enumerated notice that lists only name and region is factually wrong.",
);
const namePublicNoteDefault = formCopySource.match(
  /namePublicNote:\s*\{[\s\S]*?defaultValue:\s*\n?\s*((?:"[\s\S]*?"|`[\s\S]*?`))/,
);
assert(
  namePublicNoteDefault !== null,
  `${formCopyPath} must declare labels.namePublicNote with a defaultValue string.`,
);
assert(
  /서명한 날짜/.test(namePublicNoteDefault[1]),
  `${formCopyPath}'s namePublicNote must disclose the signing date alongside name and region — that notice sits at the moment consent is given, so it must not be narrower than the wall's actual disclosure.`,
);
// 동의를 받는 바로 그 문장이 공개 범위를 빠짐없이 열거해야 한다. 제안 한마디는
// 2026-08-31부터 명단에 함께 실리므로 동의 질문과 그 아래 안내 둘 다 이를
// 말해야 한다 — 한쪽만 말하면 실제로 읽히는 문장이 사실보다 좁아진다.
const namePublicLabelDefaultForMessage = formCopySource.match(
  /namePublicLabel:\s*\{[\s\S]*?defaultValue:\s*\n?\s*((?:"[\s\S]*?"|`[\s\S]*?`))/,
);
assert(
  namePublicLabelDefaultForMessage !== null,
  `${formCopyPath} must declare labels.namePublicLabel with a defaultValue string.`,
);
for (const [label, text] of [
  ["namePublicLabel (the consent question itself)", namePublicLabelDefaultForMessage[1]],
  ["namePublicNote", namePublicNoteDefault[1]],
]) {
  assert(
    /제안 한마디/.test(text),
    `${formCopyPath}'s ${label} must disclose that the 제안 한마디 is published on the wall — SignatureWall.tsx renders it, so the consent-point notice must not be narrower.`,
  );
}

// ---------------------------------------------------------------------------
// 3b. 폼 안 "수집 항목" 고지 ↔ /privacy §1 상호 대조.
//
//     동의를 받는 시점에 사람이 실제로 읽는 문장은 체크박스 옆 패널
//     (copy/form.ts의 privacyLines[0])이지 별도 페이지의 방침이 아니다. 그
//     패널이 방침보다 좁으면 — 예컨대 제안 한마디·이름 공개 동의 여부·IP
//     해시를 빼먹으면 — 실질적으로 작동하는 고지가 사실보다 좁아진다.
//     양쪽이 같은 항목을 열거하는지 상호 대조해 다음 드리프트를 막는다.
// ---------------------------------------------------------------------------
const privacyLinesMatch = formCopySource.match(/privacyLines:\s*\[([\s\S]*?)\n\s*\],/);
assert(privacyLinesMatch, `${formCopyPath} must declare a privacyLines array.`);
const privacyLineDefaults = [
  ...privacyLinesMatch[1].matchAll(/defaultValue:\s*\n?\s*"((?:[^"\\]|\\.)*)"/g),
].map((m) => m[1]);
assert(
  privacyLineDefaults.length >= 1,
  `${formCopyPath}'s privacyLines must carry defaultValue strings.`,
);
const formCollectionNotice = privacyLineDefaults[0];
assert(
  formCollectionNotice.startsWith("수집 항목:"),
  `${formCopyPath}'s privacyLines[0] must be the "수집 항목:" line, found: "${formCollectionNotice}".`,
);

// 각 항목은 (a) 폼 고지와 (b) /privacy §1(수집 항목 블록 + 부정 참여 방지 블록)
// 양쪽에 모두 있어야 한다. 어느 한쪽에서 사라지면 여기서 잡힌다.
// §1은 "국민 연대서명 참여 시" 블록과 "부정 참여 방지를 위한 자동 수집 정보"
// 블록으로 나뉜다 — IP 해시는 후자에만 있으므로 둘을 합쳐 대조한다.
// (antiAbuseContent는 아래 5절에서 다시 뽑아 그쪽 단언에 쓴다 — 여기서 미리
// 참조하면 TDZ에 걸리므로 지역 변수로 따로 읽는다.)
const section1AntiAbuse = extractDefaultValue(privacySource, "privacy.section1.antiAbuseContent");
const privacySection1Text = `${signupContent}\n${section1AntiAbuse}`;
for (const [term, why] of [
  ["이름 또는 닉네임", "the name field"],
  ["거주 지역", "the region fields"],
  ["소속", "the optional affiliation field"],
  ["이메일", "the optional email field"],
  ["제안 한마디", "the optional message field — it is stored, so the consent-point notice must say so"],
  ["이름 공개 동의 여부", "the name-publication consent flag stored on every row"],
  ["IP", "the hashed access IP stored for duplicate/rate-limit protection"],
]) {
  assert(
    formCollectionNotice.includes(term),
    `${formCopyPath}'s privacyLines[0] must list "${term}" (${why}) — /privacy §1 already discloses it, and the panel people actually read at the moment of consent must not be narrower than the policy page.`,
  );
  assert(
    privacySection1Text.includes(term),
    `privacy §1 (signupContent + antiAbuseContent) must list "${term}" (${why}) — copy/form.ts's privacyLines[0] discloses it, so the policy page must not fall behind.`,
  );
}
// 선택 항목 표기도 양쪽이 같아야 한다 — 필수/선택이 뒤바뀌면 동의의 의미가 달라진다.
for (const optional of ["이메일", "소속", "제안 한마디"]) {
  assert(
    new RegExp(`${optional}[^,]{0,20}\\(선택\\)`).test(formCollectionNotice),
    `${formCopyPath}'s privacyLines[0] must mark "${optional}" as (선택), matching /privacy §1.`,
  );
}

// ---------------------------------------------------------------------------
// 3c. 홈 화면 최근 서명 알림(토스트) — 다섯 번째 공개 창구.
//
//     명단 벽만이 공개 지점이 아니다. useHomeSignatureActivity가 명단 벽과
//     같은 엔드포인트에서 이름을 받아 홈 첫 화면에 "방금 OOO님이 서명했습니다"
//     토스트로 **마스킹 없이** 띄운다. 홈은 성명서 발표 자료도 /petition
//     명단도 아니다 — 고지가 공개 장소를 열거하면서 이 창구를 빼면, 이 파일이
//     3·3b절에서 세운 "열거형 고지는 사실보다 좁으면 안 된다"는 원칙을 스스로
//     어기는 셈이다. 전제(토스트가 실제로 이름을 렌더한다)와 고지 넷을 한
//     묶음으로 못박아, 나중에 한쪽만 바뀌면 걸리게 한다.
// ---------------------------------------------------------------------------
const homeToastComponentPath = "src/components/home/HomeSocialProofToast.tsx";
const homeActivityPath = "src/components/home/useHomeSignatureActivity.ts";
const homeClientPath = "src/components/home/HomeClient.tsx";
const homeToastSource = read(homeToastComponentPath);
const homeActivitySource = read(homeActivityPath);
const homeClientSource = read(homeClientPath);

// 전제 ①: 토스트가 서명자 이름을 그대로(마스킹 없이) 렌더한다.
assert(
  /\{name\}/.test(homeToastSource),
  `${homeToastComponentPath} must render {name} — the notices' claim that the home page shows signer names depends on it.`,
);
// 전제 ②: 그 이름의 출처가 명단 벽 엔드포인트다(= name_public 동의자만).
assert(
  /fetchSignatureWall\(\)/.test(homeActivitySource),
  `${homeActivityPath} must feed the toast from fetchSignatureWall() — this is what makes the home toast a disclosure venue for the same consented names.`,
);
// 전제 ③: 홈이 실제로 그 토스트를 렌더한다.
assert(
  /<HomeSocialProofToast[\s/>]/.test(homeClientSource),
  `${homeClientPath} must render <HomeSocialProofToast> — if it stops, these disclosure sentences become over-broad and should be revisited (fail loudly rather than drift).`,
);

// 고지 넷 — 국문 셋은 "홈 화면", 영문은 "home page"를 말해야 한다.
const namePublicLabelDefaultForVenue = formCopySource.match(
  /namePublicLabel:\s*\{[\s\S]*?defaultValue:\s*\n?\s*((?:"[\s\S]*?"|`[\s\S]*?`))/,
);
assert(
  namePublicLabelDefaultForVenue !== null,
  `${formCopyPath} must declare labels.namePublicLabel with a defaultValue string.`,
);
for (const [label, text] of [
  ["copy/form.ts's namePublicLabel (the consent question itself)", namePublicLabelDefaultForVenue[1]],
  ["copy/form.ts's namePublicNote", namePublicNoteDefault[1]],
  ["privacy.section1.wallContent", wallContent],
]) {
  assert(
    /홈 화면/.test(text),
    `${label} must name the home-page recent-signature notice ("홈 화면") as a disclosure venue — HomeSocialProofToast renders the signer's name there unmasked, and an enumerated notice that lists only the /petition list and future statement materials is narrower than what actually happens.`,
  );
}
// 영문판도 같은 창구를 말해야 한다. (enWallContent는 아래 8절에서 다시 뽑아
// 그쪽 단언에 쓴다 — 여기서 미리 참조하면 TDZ에 걸리므로 지역 변수로 읽는다.)
const enWallContentForVenue = extractDefaultValue(
  enPrivacySource,
  "en.privacy.section1.wallContent",
  enPrivacyPagePath,
);
assert(
  /home page/i.test(enWallContentForVenue),
  'en.privacy.section1.wallContent must name the home-page recent-signature notice ("home page") as a disclosure venue, matching the Korean notices\' 홈 화면.',
);

// ---------------------------------------------------------------------------
// 4. 기존 65건 경과 — 명단에 없는 이유를 설명하는가.
// ---------------------------------------------------------------------------
assert(
  wallContent.includes("2026년 8월 28일"),
  "privacy.section1.wallContent must explain the 2026-08-28 cutover so pre-existing signers understand why they are absent from the wall.",
);
assert(
  /region_top = '미상'/.test(migrationSource) || /'미상'/.test(migrationSource),
  `${migrationPath} must still use the '미상' sentinel for legacy signatures — this check's premise for the transition note depends on it.`,
);

// ---------------------------------------------------------------------------
// 5. IP 해시 — 원본 IP를 저장하지 않는다는 서술이 실제 구현과 맞는가.
// ---------------------------------------------------------------------------
const antiAbuseContent = extractDefaultValue(privacySource, "privacy.section1.antiAbuseContent");
assert(
  antiAbuseContent.includes("해시") || antiAbuseContent.includes("hash"),
  "privacy.section1.antiAbuseContent must disclose that the collected IP is hashed.",
);
assert(
  antiAbuseContent.includes("원본 IP") && antiAbuseContent.includes("저장하지 않"),
  "privacy.section1.antiAbuseContent must state the raw IP address is not stored.",
);
assert(
  /export function hashIp\(ip: string\): string \{[\s\S]*?createHmac\("sha256", pepper\)[\s\S]*?return createHash\("sha256"\)[\s\S]*?\n\}/.test(requestSource),
  `${requestPath}'s hashIp must hash with HMAC-SHA256 (IP_HASH_PEPPER), falling back to sha256 — this check's claim of hashing (not storing raw IP) depends on it.`,
);
// 서명 저장은 2026-08-31부터 submit_signature RPC를 거친다(재서명 시 기존 행을
// 갱신하려면 INSERT ... ON CONFLICT가 필요한데, PostgREST의 insert()로는 표현식
// 부분 유일 인덱스를 대상으로 한 upsert를 쓸 수 없다). 그래서 "원본 IP를
// 저장하지 않는다"는 주장의 근거를 두 군데서 함께 확인한다 — 앱이 해시만
// 넘기는지, 그리고 RPC 본문이 그 해시를 ip_hash 컬럼에만 넣는지.
const rpcCallStart = storeSource.indexOf('.rpc("submit_signature", {');
assert(rpcCallStart !== -1, `${storePath} must submit signatures through the submit_signature RPC.`);
const rpcArgsBlock = extractBlockAfter(storeSource, rpcCallStart);
assert(rpcArgsBlock, `${storePath}'s submit_signature call must have an argument object.`);
assert(
  /p_ip_hash:\s*ipHash/.test(rpcArgsBlock),
  `${storePath} must pass the hashed IP as p_ip_hash (not a raw ip argument) — this check's claim that the original IP is never stored depends on it.`,
);
assert(
  !/\bp_ip:\s*ip\b/.test(rpcArgsBlock),
  `${storePath} must not pass a raw "p_ip" argument alongside p_ip_hash.`,
);
const upsertMigrationPath = "supabase/migrations/20260831000000_signature_resign_upsert.sql";
assert(
  existsSync(join(root, upsertMigrationPath)),
  `${upsertMigrationPath} must exist — it defines submit_signature.`,
);
const upsertMigration = read(upsertMigrationPath);
assert(
  /ip_hash/.test(upsertMigration) && !/\bp_ip\b/.test(upsertMigration),
  `${upsertMigrationPath}'s submit_signature must store the hash in ip_hash and never take or store a raw IP.`,
);
// 중복·남용 방지는 두 기제(이메일 중복 확인 + IP 해시 기반 레이트리밋)가 함께
// 작동한다 — 문구가 이메일만 언급하고 IP 쪽 레이트리밋을 뺀 채 다시 쓰이면
// "부정 참여 방지"의 절반이 사라진 셈이라 여기서 둘 다 assert한다.
assert(
  antiAbuseContent.includes("이메일") && antiAbuseContent.includes("중복"),
  "privacy.section1.antiAbuseContent must keep disclosing email-based duplicate detection.",
);
assert(
  antiAbuseContent.includes("반복 제출") || antiAbuseContent.includes("레이트리밋"),
  "privacy.section1.antiAbuseContent must keep disclosing the IP-hash based repeat-submission limit, not just email dedup.",
);
assert(
  antiAbuseContent.includes("60초"),
  `privacy.section1.antiAbuseContent must state the actual rate-limit window (60초) — see ${storePath}'s RATE_LIMIT_WINDOW_MS.`,
);
assert(
  /export const RATE_LIMIT_WINDOW_MS = 60 \* 1000;/.test(read("src/lib/signatures/api/config.ts")),
  "src/lib/signatures/api/config.ts's RATE_LIMIT_WINDOW_MS must still be 60 seconds — this check's claim of a 60-second window depends on it.",
);

// ---------------------------------------------------------------------------
// 6. 이용 목적 — 연대서명 집계·성명서 발표·공론화 활동 + 이메일 별도 목적.
// ---------------------------------------------------------------------------
const purposeItemsStart = sectionsSource.indexOf("const privacyPurposeItems = [");
assert(purposeItemsStart !== -1, `${privacySectionsPath} must declare privacyPurposeItems.`);
const purposeItemsBlock = sectionsSource.slice(
  purposeItemsStart,
  sectionsSource.indexOf("];", purposeItemsStart),
);
const purposeTexts = [...purposeItemsBlock.matchAll(/text:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
assert(
  purposeTexts.some((t) => t.includes("연대서명") && (t.includes("집계") || t.includes("접수"))),
  "privacy.section2 purpose list must include 연대서명 집계/접수.",
);
assert(
  purposeTexts.some((t) => t.includes("성명서")),
  "privacy.section2 purpose list must include 성명서 발표.",
);
assert(
  purposeTexts.some((t) => t.includes("공론화")),
  "privacy.section2 purpose list must include 관련 공론화 활동.",
);
assert(
  purposeTexts.some((t) => t.includes("이메일") && t.includes("안내")),
  "privacy.section2 purpose list must state the email-specific purpose (활동 진행 상황 안내).",
);
// 이 목적 문구가 실제 폼의 이메일 안내 문구와 어긋나지 않는지.
assert(
  /활동 진행 상황.*안내/.test(formCopySource),
  `${formCopyPath}'s emailNote must still promise "활동 진행 상황 안내" — this check's cross-reference depends on it.`,
);

// ---------------------------------------------------------------------------
// 7. 보유 기간 — "목적을 달성할 때까지" (연대서명 및 관련 공론화 활동).
// ---------------------------------------------------------------------------
const section3Content = extractDefaultValue(privacySource, "privacy.section3.content");
assert(
  section3Content.includes("목적을 달성할 때까지"),
  'privacy.section3.content must state retention until "목적을 달성할 때까지" (matches copy/form.ts privacyLine3).',
);
assert(
  !section3Content.includes("캠페인 종료 시까지"),
  "privacy.section3.content must not keep the stale 캠페인 종료 시까지 wording.",
);
assert(
  /이용 범위:[\s\S]*?목적을 달성할 때까지/.test(formCopySource),
  `${formCopyPath}'s privacyLine3 must still promise retention until 목적을 달성할 때까지 — this check's cross-reference depends on it.`,
);

// ---------------------------------------------------------------------------
// 8. /en/privacy — 국문과 같은 사실을 말하는가.
//
//    자연어 문서 두 벌을 문자열 동치로 비교할 수는 없다. 대신 핵심 사실이
//    영문 쪽에도 "존재하는지"만 앵커한다: 갱신일, 명단 공개 조건, 비공개 시
//    총계 반영, 2026-08-28 경과, 보유기간 표현, IP 해시 고지. 국문판이 이미
//    구현과 대조 검증됐으므로, 영문판이 같은 사실을 언급하는지만 확인하면
//    "다른 언어가 다른 말을 하는" 상황을 막을 수 있다.
// ---------------------------------------------------------------------------
const enSubtitle = extractDefaultValue(enPrivacySource, "en.privacy.header.subtitle", enPrivacyPagePath);
assert(
  enSubtitle.includes("January") && enSubtitle.includes("2027"),
  `en.privacy.header.subtitle must reflect the 2027-01 carpool/performance revision date, found: "${enSubtitle}".`,
);
assert(
  !enSubtitle.includes("March") && !enSubtitle.includes("December 27, 2026"),
  "en.privacy.header.subtitle must not show a stale revision date.",
);

const enSignupContent = extractDefaultValue(
  enPrivacySource,
  "en.privacy.section1.signupContent",
  enPrivacyPagePath,
);
for (const term of ["region", "email", "14 years old"]) {
  assert(
    enSignupContent.toLowerCase().includes(term.toLowerCase()),
    `en.privacy.section1.signupContent must mention "${term}" — the Korean signupContent covers the same fact.`,
  );
}
assert(
  !enSignupContent.includes("message of support"),
  "en.privacy.section1.signupContent must not keep the pre-solidarity-petition 3-field copy (\"message of support\").",
);

const enWallContent = extractDefaultValue(enPrivacySource, "en.privacy.section1.wallContent", enPrivacyPagePath);
assert(
  enWallContent.includes("/petition"),
  "en.privacy.section1.wallContent must name the /petition page, matching the Korean wallContent.",
);
assert(
  /publish/i.test(enWallContent),
  "en.privacy.section1.wallContent must disclose that consenting signers' names/regions are published on the wall.",
);
assert(
  /total signature count/i.test(enWallContent),
  "en.privacy.section1.wallContent must state non-public signatures still count toward the total, matching the Korean 총 서명 수 claim.",
);
assert(
  /message/i.test(enWallContent) && !/message[^.]{0,60}never published/i.test(enWallContent),
  "en.privacy.section1.wallContent must disclose that the signer's message is published (and must not still claim it is never published), matching the Korean 제안 한마디 disclosure.",
);
assert(
  enWallContent.includes("August 28, 2026"),
  "en.privacy.section1.wallContent must disclose the 2026-08-28 cutover, matching the Korean wallContent's 이전 65건 note.",
);
// 국문·영문이 같은 컷오버 날짜를 말하는지 상호 anchoring — 한쪽만 날짜가
// 바뀌면(예: 국문만 갱신) 여기서 잡힌다.
assert(
  wallContent.includes("2026년 8월 28일") === enWallContent.includes("August 28, 2026"),
  "privacy.section1.wallContent (KO) and en.privacy.section1.wallContent (EN) must agree on whether the 2026-08-28 cutover is disclosed.",
);
// 국문 wallContent와 같은 이유로, 영문판도 "서명한 날짜"가 공개된다는 사실을
// 담아야 한다 — 한 언어만 고치면 다른 언어가 계속 좁은 고지를 하게 된다.
assert(
  /date you signed|signing date|date of (?:your )?signature/i.test(enWallContent),
  "en.privacy.section1.wallContent must disclose that the signing date is published, matching the Korean wallContent's 서명한 날짜 (SignatureWall.tsx renders <time dateTime={entry.createdAt}>).",
);

const enAntiAbuseContent = extractDefaultValue(
  enPrivacySource,
  "en.privacy.section1.antiAbuseContent",
  enPrivacyPagePath,
);
assert(
  /hash/i.test(enAntiAbuseContent),
  "en.privacy.section1.antiAbuseContent must disclose IP hashing, matching the Korean antiAbuseContent.",
);
assert(
  /original ip .*never stored|never store.*original ip/i.test(enAntiAbuseContent),
  "en.privacy.section1.antiAbuseContent must state the original IP is never stored.",
);

const enSection3Content = extractDefaultValue(enPrivacySource, "en.privacy.section3.content", enPrivacyPagePath);
assert(
  /purposes .*(have been )?achieved|until.*achieved/i.test(enSection3Content),
  'en.privacy.section3.content must state retention until the purpose is achieved ("목적을 달성할 때까지"), not a fixed campaign-end date.',
);
assert(
  !/campaign ends/i.test(enSection3Content),
  "en.privacy.section3.content must not keep the stale \"until the campaign ends\" wording.",
);

// 영문 목적 목록도 같은 4가지 사실(연대서명 집계·성명서 발표·이메일 안내·GA)을
// 담아야 한다 — 국문 section2와 항목 수·핵심어를 맞춘다.
const enPurposeItemsStart = enSectionsSource.indexOf("const privacyPurposeItems = [");
assert(enPurposeItemsStart !== -1, `${enPrivacySectionsPath} must declare privacyPurposeItems.`);
const enPurposeItemsBlock = enSectionsSource.slice(
  enPurposeItemsStart,
  enSectionsSource.indexOf("];", enPurposeItemsStart),
);
const enPurposeTexts = [...enPurposeItemsBlock.matchAll(/text:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1]);
assert(
  enPurposeTexts.length === purposeTexts.length,
  `en.privacy.section2 purpose list must declare the same number of items as the Korean list (${purposeTexts.length}), found ${enPurposeTexts.length}.`,
);
assert(
  enPurposeTexts.some((t) => /solidarity petition/i.test(t)),
  "en.privacy.section2 purpose list must include the solidarity-petition tally purpose.",
);
assert(
  enPurposeTexts.some((t) => /statement/i.test(t) && /advocacy/i.test(t)),
  "en.privacy.section2 purpose list must include the public-statement / advocacy purpose.",
);
assert(
  enPurposeTexts.some((t) => /email/i.test(t) && /progress/i.test(t)),
  "en.privacy.section2 purpose list must include the email-specific update purpose.",
);

// 송캠프 참가 신청은 이름·전화·이메일과 IP 해시를 수집하고 2027-02-28 이후 파기한다.
// 방침에서 이 수집·보관 사실을 빠뜨리면 실제 폼과 고지가 어긋난다.
const songcampContent = extractDefaultValue(privacySource, "privacy.section1.songcampContent");
assert(
  songcampContent.includes("휴대전화번호") && songcampContent.includes("이메일") && songcampContent.includes("2027년 2월 28일"),
  "privacy.section1.songcampContent must disclose the Song Camp fields and the 2027-02-28 retention cutover.",
);
const enSongcampContent = extractDefaultValue(enPrivacySource, "en.privacy.section1.songcampContent", enPrivacyPagePath);
assert(
  enSongcampContent.includes("mobile phone number") && enSongcampContent.includes("February 28, 2027"),
  "en.privacy.section1.songcampContent must disclose the Song Camp fields and the 2027-02-28 retention cutover.",
);

assert(
  read("src/app/privacy/PrivacySectionsClient.tsx").includes("송캠프 참가 신청 접수 및 행사 운영"),
  "privacy.section2 purpose list must include receiving and running Song Camp applications.",
);
assert(
  read("src/app/en/privacy/EnglishPrivacySectionsClient.tsx").includes("Song Camp applications"),
  "en.privacy.section2 purpose list must include receiving and running Song Camp applications.",
);
assert(
  extractDefaultValue(privacySource, "privacy.section3.content").includes("2027년 2월 28일"),
  "privacy.section3.content must cross-reference the 2027-02-28 Song Camp retention cutover.",
);
assert(
  extractDefaultValue(enPrivacySource, "en.privacy.section3.content", enPrivacyPagePath).includes("February 28, 2027"),
  "en.privacy.section3.content must cross-reference the 2027-02-28 Song Camp retention cutover.",
);

// 송캠프 카풀 좌석과 주말 공연 출연 신청도 각각 수집 항목·보관 기간·공개 범위를 고지한다.
const carpoolPrivacy = extractDefaultValue(privacySource, "privacy.section1.carpoolContent");
assert(
  carpoolPrivacy.includes("휴대전화번호") &&
    carpoolPrivacy.includes("2027년 2월 28일") &&
    carpoolPrivacy.includes("IP") &&
    carpoolPrivacy.includes("탑승 확정 명단에 표시") &&
    carpoolPrivacy.includes("휴대전화번호는 공개되지 않"),
  "privacy.section1.carpoolContent must disclose carpool fields, the 2027-02-28 retention cutover, IP hashing, public display of rider names, and that phone numbers are not published.",
);
const namudaPrivacy = extractDefaultValue(privacySource, "privacy.section1.namudaContent");
assert(
  namudaPrivacy.includes("팀 이름") &&
    namudaPrivacy.includes("2027년 3월 31일") &&
    namudaPrivacy.includes("IP") &&
    namudaPrivacy.includes("대표자 연락처는 공개되지 않"),
  "privacy.section1.namudaContent must disclose performance application fields, the 2027-03-31 retention cutover, IP hashing, and that contact details are not published.",
);
const enCarpoolPrivacy = extractDefaultValue(
  enPrivacySource,
  "en.privacy.section1.carpoolContent",
  enPrivacyPagePath,
);
assert(
  enCarpoolPrivacy.includes("February 28, 2027"),
  "en.privacy.section1.carpoolContent must cross-reference the 2027-02-28 retention cutover.",
);
assert(
  enCarpoolPrivacy.includes("confirmed-rider list") &&
    /phone numbers are not published/i.test(enCarpoolPrivacy),
  "en.privacy.section1.carpoolContent must disclose that rider names are shown publicly and phone numbers are not published.",
);
assert(
  extractDefaultValue(enPrivacySource, "en.privacy.section1.namudaContent", enPrivacyPagePath).includes(
    "March 31, 2027",
  ),
  "en.privacy.section1.namudaContent must cross-reference the 2027-03-31 retention cutover.",
);
assert(
  extractDefaultValue(privacySource, "privacy.section3.content").includes("2027년 3월 31일") &&
    extractDefaultValue(enPrivacySource, "en.privacy.section3.content", enPrivacyPagePath).includes(
      "March 31, 2027",
    ),
  "privacy.section3.content must cross-reference the 2027-03-31 performance application retention cutover in both languages.",
);

console.log("Privacy policy checks passed.");
