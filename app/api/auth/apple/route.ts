import { NextResponse } from "next/server";

export async function GET() {
  const params = new URLSearchParams({
    response_type: "code",
    response_mode: "form_post",
    client_id: process.env.APPLE_CLIENT_ID!,
    redirect_uri: process.env.APPLE_REDIRECT_URI!,
    scope: "name email",
    state: "random_state",
  });

  const url = `https://appleid.apple.com/auth/authorize?${params.toString()}`;

  console.log("Redirecting to Apple Auth URL:", url);

  return NextResponse.redirect(url);
}
