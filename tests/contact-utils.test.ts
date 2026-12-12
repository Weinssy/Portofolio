import { describe, expect, it } from "vitest";
import {
  buildMailtoHref,
  formatInquiryClipboardText,
  validateInquiry,
} from "@/lib/contact-utils";

describe("contact inquiry validation and builders", () => {
  it("flags empty name, invalid email, and short message in English and Indonesian", () => {
    const enErrors = validateInquiry(
      { name: " ", email: "not-an-email", message: "Hi" },
      "en"
    );
    expect(enErrors.name).toBeTruthy();
    expect(enErrors.email).toBeTruthy();
    expect(enErrors.message).toBeTruthy();

    const idErrors = validateInquiry(
      { name: "", email: "test@", message: "Pendek" },
      "id"
    );
    expect(idErrors.name).toContain("nama");
    expect(idErrors.email).toContain("email");
    expect(idErrors.message).toContain("10 karakter");
  });

  it("returns empty errors object for valid inquiry input", () => {
    const errors = validateInquiry(
      {
        name: "Budi Santoso",
        email: "budi@perusahaan.co.id",
        message: "Kami ingin diskusi mengenai pembuatan sistem kasir UMKM.",
      },
      "id"
    );
    expect(errors).toEqual({});
  });

  it("builds a properly URL-encoded mailto href targeting rifazamzami13@gmail.com", () => {
    const href = buildMailtoHref({
      name: "Dina & Tim",
      email: "dina@studio.id",
      message: "Halo Rifa,\nTertarik kerja sama web Next.js + Supabase.",
    });
    expect(href.startsWith("mailto:rifazamzami13@gmail.com?")).toBe(true);
    expect(href).toContain("subject=");
    expect(href).toContain("body=");
    expect(href).toContain(encodeURIComponent("Dina & Tim"));
    expect(href).toContain(encodeURIComponent("dina@studio.id"));
  });

  it("formats a clean plain-text clipboard brief without em dashes", () => {
    const text = formatInquiryClipboardText({
      name: "Raka Pratama",
      email: "raka@example.com",
      message: "Looking for a software engineering intern starting next semester.",
    });
    expect(text).toContain("Raka Pratama");
    expect(text).toContain("raka@example.com");
    expect(text).not.toContain("\u2014");
  });
});
