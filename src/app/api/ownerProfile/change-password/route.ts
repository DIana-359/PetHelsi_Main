import { NextRequest, NextResponse } from "next/server";
import { authCookieOptions } from "@/lib/cookieOptions";
import { getServerToken } from "@/lib/getServerToken";

export async function PUT(req: NextRequest) {
  try {
    const token = await getServerToken();

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const backendRes = await fetch(
      `${process.env.API_URL}/v1/owners/change-password`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      }
    );

    const data = await backendRes.json().catch(() => ({}));

    const response = NextResponse.json(data, {
      status: backendRes.status,
    });

    if (backendRes.ok) {
      if (data.accessToken) {
        response.cookies.set("auth-token", data.accessToken, authCookieOptions);
      }

      if (data.refreshToken) {
        response.cookies.set("refresh-token", data.refreshToken, authCookieOptions);
      }
    }

    return response;
  } catch (error) {
    console.error("Change password error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
