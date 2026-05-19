import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const res = await fetch("http://localhost:8000/api/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error("Compare proxy error:", error);
    return NextResponse.json(
      { success: false, error: "Could not connect to backend server." },
      { status: 500 }
    );
  }
}