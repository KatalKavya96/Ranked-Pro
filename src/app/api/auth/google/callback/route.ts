import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { setSessionCookie } from "@/lib/cookies";
import { signSession } from "@/lib/jwt";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  if (!code) return NextResponse.redirect(new URL("/", req.url));

  const client_id = process.env.GOOGLE_CLIENT_ID!;
  const client_secret = process.env.GOOGLE_CLIENT_SECRET!;
  const redirect_uri = process.env.GOOGLE_REDIRECT_URI!;

  // Exchange code for tokens
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code, client_id, client_secret, redirect_uri, grant_type: "authorization_code",
    }),
  });
  const tokenJson = await tokenRes.json();
  const idToken = tokenJson.id_token as string | undefined;

  if (!idToken) return NextResponse.redirect(new URL("/", req.url));

  // Decode ID token (we could verify signature, but Google's token endpoint already did checks;
  // for higher security, verify JWT with Google public keys.)
  const payload = JSON.parse(Buffer.from(idToken.split(".")[1], "base64").toString("utf8"));

  const googleId = payload.sub as string;
  const email = payload.email as string | undefined;
  const name = (payload.name as string) || "";
  const image = (payload.picture as string) || "";

  await connectDB();
  let user = await User.findOne({ googleId });
  if (!user) {
    // If no googleId match, try by email
    user = await User.findOne({ email });
  }
  if (!user) {
    user = await User.create({ googleId, email, name, image });
  } else if (!user.googleId) {
    user.googleId = googleId;
    if (email && !user.email) user.email = email;
    if (name && !user.name) user.name = name;
    if (image && !user.image) user.image = image;
    await user.save();
  }

  const session = await signSession({ sub: user._id.toString(), email: user.email, googleId });
  setSessionCookie(session);

  // Redirect anywhere (dashboard, home, etc.)
  return NextResponse.redirect(new URL("/dashboard", req.url));
}
