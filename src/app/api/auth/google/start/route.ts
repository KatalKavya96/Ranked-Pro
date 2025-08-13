import { NextResponse } from "next/server";

export async function GET() {
  const clientId = process.env.GOOGLE_CLIENT_ID!;
  const redirectUri = encodeURIComponent(process.env.GOOGLE_REDIRECT_URI!);
  const scope = encodeURIComponent("openid email profile");
  const state = Math.random().toString(36).slice(2); // add CSRF store if you want

  const url =
    `https://accounts.google.com/o/oauth2/v2/auth?` +
    `client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&` +
    `scope=${scope}&access_type=offline&prompt=consent&state=${state}`;

  return NextResponse.redirect(url);
}
