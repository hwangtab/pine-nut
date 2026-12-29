import { readdirSync, readFileSync } from "node:fs";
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

const proxySource = read("src/proxy.ts");
const adminSessionSource = read("src/lib/data/admin-session.ts");
const actionAuthSource = read("src/lib/actions/auth.ts");
const adminMembersSource = read("src/lib/data/admin-members.ts");
const migrationSql = read("supabase/migrations/20260701000001_admin_role_security_hardening.sql")
  .toLowerCase()
  .replace(/\s+/g, " ");

assert(
  proxySource.includes("supabase.auth.getClaims()"),
  "admin proxy must verify the session JWT locally via getClaims (falls back to getUser for symmetric keys).",
);
assert(
  proxySource.includes('supabase.rpc("admin_role")') &&
    proxySource.includes("isAdminRole(roleData)") &&
    proxySource.includes("const canAccessAdmin = role !== null"),
  "admin proxy must resolve the admin role via RPC and fail closed when it is not a valid role.",
);
assert(
  proxySource.includes('headers.delete("x-admin-role")') &&
    proxySource.includes('requestHeaders.set("x-admin-role", role)'),
  "admin role header must be stripped from incoming requests and only set from the verified RPC result.",
);
assert(
  proxySource.includes("isAdminPublicPage") &&
    proxySource.includes("canAccessAdmin") &&
    proxySource.includes("redirectPreservingCookies"),
  "admin login/signup must stay reachable for non-admin or unclaimed users.",
);
assert(
  proxySource.includes('redirectPreservingCookies("/login"'),
  "unauthenticated users must be redirected to /login from protected admin pages.",
);
assert(
  proxySource.includes('redirectPreservingCookies("/mypage"'),
  "authenticated non-admins must be redirected to /mypage from protected admin pages.",
);
assert(
  proxySource.includes("pendingCookies") &&
    proxySource.includes("applyCookiesToResponse") &&
    proxySource.includes("response.cookies.set") &&
    proxySource.includes("redirect") &&
    proxySource.includes("applyCookiesToResponse(redirect"),
  "redirects must preserve refreshed Supabase session cookies (avoid silent logout).",
);
assert(
  proxySource.includes("mergeCookiesIntoRequestHeaders") &&
    proxySource.includes('headers.set("cookie"') &&
    proxySource.includes("isDeletingCookie") &&
    proxySource.includes("request: { headers: requestHeaders }"),
  "refreshed cookies must also be merged into downstream request headers so layout/page do not refresh the token a second time.",
);

const adminPages = readdirSync(join(root, "src/app/admin"), { recursive: true })
  .map(String)
  .filter((entry) => entry.endsWith("page.tsx"))
  .filter((entry) => !["login/page.tsx", "signup/page.tsx"].includes(entry.replaceAll("\\", "/")));
for (const pageEntry of adminPages) {
  const pageSource = read(join("src/app/admin", pageEntry));
  assert(
    pageSource.includes("getAdminContext"),
    `admin page src/app/admin/${pageEntry} must call getAdminContext as defense-in-depth behind the proxy.`,
  );
}
assert(
  migrationSql.includes("idx_admin_members_email_normalized_unique") &&
    migrationSql.includes("lower(btrim(email))"),
  "admin member emails must have a normalized unique index.",
);
assert(
  migrationSql.includes("admin_members_email_lowercase") &&
    migrationSql.includes("email = lower(btrim(email))"),
  "admin member emails must be stored in canonical lowercase form.",
);
assert(
  migrationSql.includes('drop policy if exists "audit_admin_insert"') &&
    migrationSql.includes('create policy "audit_editor_insert"') &&
    migrationSql.includes("with check (admin_can_edit())"),
  "audit log inserts must be limited to editor+ admins, not read-only viewers.",
);
assert(
  adminSessionSource.includes("cache(") &&
    adminSessionSource.includes("pickHighestAdminMember") &&
    adminSessionSource.includes("ROLE_RANK") &&
    !adminSessionSource.includes('.order("role"'),
  "admin session resolution must be request-cached and choose roles by product rank, not lexicographic SQL ordering.",
);
assert(
  adminSessionSource.includes("supabase.auth.getClaims()") &&
    adminSessionSource.includes("claims?.sub") &&
    adminSessionSource.includes("Promise.all") &&
    adminSessionSource.includes('eq("user_id", userId)') &&
    adminSessionSource.includes('eq("email", email)'),
  "admin session resolution must verify the session JWT via getClaims and load user_id/email membership rows in parallel.",
);
assert(
  actionAuthSource.includes("loadAdminContext") &&
    !actionAuthSource.includes('.order("role"'),
  "server-action auth helpers must reuse the cached admin context.",
);
assert(
  adminMembersSource.includes("loadAdminContext") &&
    !adminMembersSource.includes('.order("role"'),
  "admin UI role checks must reuse the same ranked/cached admin context as actions.",
);

console.log("Admin auth gate checks passed.");
