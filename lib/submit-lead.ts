"use client";

import type { Dil } from "./i18n";

export type LeadPayload = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  honeypot: string;
};

export type LeadResult = { ok: true } | { ok: false; error: string };

// Bu dal yalnızca Coolify pilotu içindir; yanlışlıkla canlı anahtar verilse bile
// teklif RPC'sine veya başka bir servise istek gönderilmez.
export async function submitLead(payload: LeadPayload, dil: Dil = "tr"): Promise<LeadResult> {
  void payload;
  return {
    ok: false,
    error: dil === "en" ? "Request submission is disabled in the pilot." : "Pilot ortamında talep gönderimi kapalıdır.",
  };
}
