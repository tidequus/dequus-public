// Every member route needs a session. Sessions are not issued by this build.
const MEMBER_ROUTES = ["/v0/rooms", "/v0/notes", "/v0/staff", "/v0/reports"];

export function handleApi(method, path) {
  if (path === "/v0/health") {
    return method === "GET" ? { status: 200, body: { ok: true } } : { status: 405, body: { error: "method_not_allowed" } };
  }
  if (MEMBER_ROUTES.some((route) => path === route || path.startsWith(`${route}/`))) {
    return { status: 401, body: { error: "session_required" } };
  }
  return { status: 404, body: { error: "not_found" } };
}
