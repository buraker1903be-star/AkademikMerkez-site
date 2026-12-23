import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ ortam: "coolify-pilot", crm_yazma: false, analitik: false, veritabani: "ayri-supabase-yok" });
}
