// app/api/contact/route.ts
import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();
    console.log('/api/contact POST payload:', { name, email, message });

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      console.log('/api/contact validation failed');
      return NextResponse.json({ error: "Missing fields" }, { status: 422 });
    }
    const stmt = db.prepare("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)");
    const info = stmt.run(name.trim(), email.trim(), message.trim());
    console.log('/api/contact inserted id:', info.lastInsertRowid);
    return NextResponse.json({ ok: true, id: info.lastInsertRowid }, { status: 201 });
  } catch (err) {
    console.error('/api/contact error:', err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}