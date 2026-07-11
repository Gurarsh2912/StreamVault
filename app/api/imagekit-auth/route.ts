import { getUploadAuthParams } from "@imagekit/next/server";

export async function GET() {
  try {
    const authenticationParameters = getUploadAuthParams({
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
      publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY!,
    });

    return Response.json(authenticationParameters);
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Authentication for ImageKit failed" },
      { status: 500 }
    );
  }
}