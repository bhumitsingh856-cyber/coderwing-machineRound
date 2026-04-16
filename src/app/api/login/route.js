import { NextResponse } from "next/server";

export async function POST(req) {
  const { username, password } = await req.json();
  console.log("1", username, password);
  try {
    if (username === "admin" && password === "admin") {
      return NextResponse.json({ success: true, message: "Login successful" });
    } else {
      return NextResponse.json({ success: false, message: "Login failed" });
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: "Internal server error !",
    });
  }
}
