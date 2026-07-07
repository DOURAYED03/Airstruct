import { NextResponse } from "next/server";
import { Resend } from "resend";
import { CONTACT_EMAIL, RESEND_FROM_EMAIL } from "./contact-config";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    let body: Record<string, unknown> = {};

    try {
      const rawBody = await request.text();
      if (rawBody) {
        body = JSON.parse(rawBody) as Record<string, unknown>;
      }
    } catch {
      return NextResponse.json(
        { success: false, message: "Veuillez renseigner un nom, une adresse email valide et un message." },
        { status: 400 }
      );
    }

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !message || !emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Veuillez renseigner un nom, une adresse email valide et un message." },
        { status: 400 }
      );
    }

    if (!resend) {
      console.error("RESEND_API_KEY is not configured.");
      return NextResponse.json(
        { success: false, message: "Une erreur est survenue, veuillez réessayer" },
        { status: 500 }
      );
    }

    const { error } = await resend.emails.send({
      from: `AirStruct Consulting <${RESEND_FROM_EMAIL}>`,
      to: [CONTACT_EMAIL],
      replyTo: email,
      subject: `Nouveau message de ${name}`,
      html: `
        <p><strong>Nom:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br />")}</p>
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
