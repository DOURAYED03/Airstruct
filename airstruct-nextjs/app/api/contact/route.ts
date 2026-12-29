import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_EMAIL, RESEND_FROM_EMAIL } from "./contact-config";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_LENGTH = 16_000;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}

function invalidRequest() {
  return NextResponse.json(
    { success: false, message: "Veuillez renseigner un nom, une adresse email valide et un message." },
    { status: 400 }
  );
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > MAX_BODY_LENGTH) {
      return NextResponse.json({ success: false, message: "Le message est trop volumineux." }, { status: 413 });
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_LENGTH) {
      return NextResponse.json({ success: false, message: "Le message est trop volumineux." }, { status: 413 });
    }

    let body: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(rawBody);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return invalidRequest();
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return invalidRequest();
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const company = typeof body.company === "string" ? body.company.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (
      !name ||
      name.length > 120 ||
      !emailRegex.test(email) ||
      email.length > 254 ||
      company.length > 160 ||
      !message ||
      message.length > 5_000
    ) {
      return invalidRequest();
    }

    if (!resend) {
      console.error("RESEND_API_KEY is not configured.");
      return NextResponse.json(
        { success: false, message: "Une erreur est survenue, veuillez réessayer" },
        { status: 500 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = escapeHtml(company);
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");
    const subjectName = name.replace(/[\r\n]+/g, " ").slice(0, 120);

    const { error } = await resend.emails.send({
      from: `AirStruct Consulting <${RESEND_FROM_EMAIL}>`,
      to: [CONTACT_EMAIL],
      replyTo: email,
      subject: `Nouveau message de ${subjectName}`,
      html: `
        <p><strong>Nom:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        ${company ? `<p><strong>Entreprise:</strong> ${safeCompany}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        {
          success: false,
          message:
            error.name === "validation_error"
              ? "La configuration Resend n’autorise pas encore cet envoi. Vérifiez l’adresse expéditrice et le destinataire."
              : "Une erreur est survenue, veuillez réessayer",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: "Message envoyé avec succès" }, { status: 200 });
  } catch (error) {
    console.error("Contact form submission failed:", error);
    return NextResponse.json(
      { success: false, message: "Une erreur est survenue, veuillez réessayer" },
      { status: 500 }
    );
  }
}
