import { Buffer } from "node:buffer";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const MAX_ATTACHMENT_SIZE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".dwg", ".dxf", ".step", ".stp", ".pdf", ".jpg", ".jpeg", ".png"];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getRequiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = String(formData.get("name") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const honeypot = String(formData.get("website") || "").trim();
    const attachment = formData.get("attachment");

    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: "Заполните обязательные поля: имя, телефон, email, сообщение." },
        { status: 400 },
      );
    }

    let mailAttachment:
      | {
          filename: string;
          content: Buffer;
        }
      | undefined;

    if (attachment instanceof File && attachment.size > 0) {
      const lowerCaseName = attachment.name.toLowerCase();
      const extensionAllowed = ALLOWED_EXTENSIONS.some((extension) => lowerCaseName.endsWith(extension));
      if (!extensionAllowed) {
        return NextResponse.json({ error: "Недопустимый формат файла." }, { status: 400 });
      }

      if (attachment.size > MAX_ATTACHMENT_SIZE_BYTES) {
        return NextResponse.json({ error: "Файл больше 10 МБ." }, { status: 400 });
      }

      const fileBuffer = Buffer.from(await attachment.arrayBuffer());
      mailAttachment = {
        filename: attachment.name,
        content: fileBuffer,
      };
    }

    const smtpHost = getRequiredEnv("SMTP_HOST");
    const smtpPort = Number(getRequiredEnv("SMTP_PORT"));
    const smtpUser = getRequiredEnv("SMTP_USER");
    const smtpPass = getRequiredEnv("SMTP_PASS");
    const recipientEmail = getRequiredEnv("CONTACT_FORM_TO_EMAIL");

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const escapedName = escapeHtml(name);
    const escapedCompany = escapeHtml(company || "—");
    const escapedPhone = escapeHtml(phone);
    const escapedEmail = escapeHtml(email);
    const escapedMessage = escapeHtml(message).replace(/\n/g, "<br />");

    const html = `
      <h2>Новая заявка с сайта</h2>
      <p><b>Имя:</b> ${escapedName}</p>
      <p><b>Компания:</b> ${escapedCompany}</p>
      <p><b>Телефон:</b> ${escapedPhone}</p>
      <p><b>Email:</b> ${escapedEmail}</p>
      <p><b>Описание задачи:</b></p>
      <p>${escapedMessage}</p>
    `;

    await transporter.sendMail({
      from: `"Сайт ГУРТ" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: email,
      subject: "Новая заявка с формы контактов",
      text: [
        "Новая заявка с сайта",
        `Имя: ${name}`,
        `Компания: ${company || "—"}`,
        `Телефон: ${phone}`,
        `Email: ${email}`,
        "Описание задачи:",
        message,
      ].join("\n"),
      html,
      attachments: mailAttachment ? [mailAttachment] : [],
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Не удалось отправить заявку" }, { status: 500 });
  }
}
