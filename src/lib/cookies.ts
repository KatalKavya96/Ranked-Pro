import { cookies } from "next/headers";

const NAME = "ranked_session";

export function setSessionCookie(token: string) {
  cookies().set(NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}
export function clearSessionCookie() {
  cookies().set(NAME, "", { httpOnly: true, maxAge: 0, path: "/" });
}
export function getSessionCookie() {
  return cookies().get(NAME)?.value || null;
}
