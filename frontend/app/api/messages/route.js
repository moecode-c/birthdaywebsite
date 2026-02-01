import { NextResponse } from "next/server";
import { connectToDatabase } from "@/backend/mongoose";
import Message from "@/backend/models/Message";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectToDatabase();
    const items = await Message.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ items });
  } catch (error) {
    console.error("GET /api/messages failed:", error);
    return NextResponse.json(
      { error: "Database connection failed. Check MONGODB_URI and allowlist." },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = body?.name?.trim();
    const message = body?.message?.trim();

    if (!name || !message) {
      return NextResponse.json(
        { error: "Name and message are required" },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const item = await Message.create({ name, message });
    return NextResponse.json({ item }, { status: 201 });
  } catch (error) {
    console.error("POST /api/messages failed:", error);
    return NextResponse.json(
      { error: "Database connection failed. Check MONGODB_URI and allowlist." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    await connectToDatabase();
    const deleted = await Message.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/messages failed:", error);
    return NextResponse.json(
      { error: "Database connection failed. Check MONGODB_URI and allowlist." },
      { status: 500 }
    );
  }
}
