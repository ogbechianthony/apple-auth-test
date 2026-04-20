import axios from "axios";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { generateAppleClientSecret } from "@/lib/apple";

export async function POST(req: Request) {
  const formData = await req.formData();

  const code = formData.get("code");

  if (!code) {
    return NextResponse.json({ error: "No code returned" }, { status: 400 });
  }

  try {
    const clientSecret = generateAppleClientSecret();

    const tokenRes = await axios.post(
      "https://appleid.apple.com/auth/token",
      new URLSearchParams({
        grant_type: "authorization_code",
        code: code as string,
        redirect_uri: process.env.APPLE_REDIRECT_URI!,
        client_id: process.env.APPLE_CLIENT_ID!,
        client_secret: clientSecret,
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      },
    );

    console.log("tokenRes", tokenRes);

    const { id_token } = tokenRes.data;

    console.log("id_token", id_token);

    const decoded = jwt.decode(id_token);

    console.log("decoded", decoded);

    return NextResponse.json({
      success: true,
      appleUser: decoded,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      {
        error:
          (error as { response?: { data?: unknown }; message?: string })
            .response?.data || (error as { message?: string }).message,
      },
      { status: 500 },
    );
  }
}
