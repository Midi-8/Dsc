import nodemailer from "nodemailer";
import { Resend } from "resend";
import { COMPANY } from "@/data/company";
import { escapeHtml, type SanitizedContactData } from "@/lib/contact/sanitize";

export class MailerConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailerConfigurationError";
  }
}

export interface SendContactResult {
  provider: "resend" | "smtp" | "test";
}

function buildSubject(data: SanitizedContactData): string {
  if (data.assunto) {
    return `[Website] ${data.assunto} — ${data.nome}`;
  }
  return `[Website] Novo contacto: ${data.nome}`;
}

function buildTextBody(data: SanitizedContactData): string {
  const lines = [
    `Novo pedido de contacto através do website (${data.locale.toUpperCase()})`,
    "------------------------------------------------------------",
    `Nome: ${data.nome}`,
    `Email: ${data.email}`,
    `Telefone: ${data.telefone || "Não indicado"}`,
    `Assunto: ${data.assunto || "Contacto geral"}`,
    "",
    "Mensagem:",
    data.mensagem,
    "",
    "------------------------------------------------------------",
    "Consentimento RGPD confirmado pelo utilizador no formulário.",
  ];
  return lines.join("\n");
}

function buildHtmlBody(data: SanitizedContactData): string {
  const safeName = escapeHtml(data.nome);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.telefone || "Não indicado");
  const safeSubject = escapeHtml(data.assunto || "Contacto geral");
  const safeMessage = escapeHtml(data.mensagem).replace(/\n/g, "<br />");
  const safeLocale = escapeHtml(data.locale.toUpperCase());

  return `<!DOCTYPE html>
<html lang="pt">
<head>
  <meta charset="utf-8" />
  <title>Novo contacto — DSC Têxteis</title>
</head>
<body style="margin:0;padding:24px;background-color:#F6F4F0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0E2235;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background-color:#FFFFFF;border:1px solid #DFDBD3;">
    <tr>
      <td style="padding:28px 32px;border-bottom:1px solid #DFDBD3;background-color:#0E2235;color:#FFFFFF;">
        <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:#E59A4B;">DSC Têxteis · Website (${safeLocale})</p>
        <h1 style="margin:0;font-size:22px;font-weight:400;">Novo pedido de contacto</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;line-height:1.6;">
          <tr>
            <td style="padding:8px 0;color:#6E747A;width:120px;vertical-align:top;">Nome</td>
            <td style="padding:8px 0;color:#0E2235;font-weight:500;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#6E747A;vertical-align:top;">Email</td>
            <td style="padding:8px 0;"><a href="mailto:${safeEmail}" style="color:#075E94;text-decoration:none;">${safeEmail}</a></td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#6E747A;vertical-align:top;">Telefone</td>
            <td style="padding:8px 0;color:#0E2235;">${safePhone}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#6E747A;vertical-align:top;">Assunto</td>
            <td style="padding:8px 0;color:#0E2235;">${safeSubject}</td>
          </tr>
        </table>
        <div style="margin-top:20px;padding-top:20px;border-top:1px solid #DFDBD3;">
          <p style="margin:0 0 8px 0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#6E747A;">Mensagem</p>
          <p style="margin:0;font-size:14px;line-height:1.7;color:#0E2235;">${safeMessage}</p>
        </div>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 32px;background-color:#EFECE7;font-size:12px;color:#6E747A;">
        Consentimento RGPD confirmado no envio · Responder diretamente para ${safeEmail}
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendContactEmail(
  data: SanitizedContactData
): Promise<SendContactResult> {
  const to = process.env.CONTACT_TO_EMAIL?.trim() || COMPANY.email;
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "DSC Website <noreply@dsc-texteis.com>";
  const subject = buildSubject(data);
  const text = buildTextBody(data);
  const html = buildHtmlBody(data);

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: data.email,
      subject,
      html,
      text,
    });

    if (error) {
      throw new Error(`Resend delivery error: ${error.name}`);
    }

    return { provider: "resend" };
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  if (smtpHost) {
    const port = Number(process.env.SMTP_PORT || "587");
    const secure = process.env.SMTP_SECURE === "true" || port === 465;
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(port) ? port : 587,
      secure,
      ...(user && pass ? { auth: { user, pass } } : {}),
    });

    await transporter.sendMail({
      from,
      to,
      replyTo: data.email,
      subject,
      html,
      text,
    });

    return { provider: "smtp" };
  }

  if (process.env.CONTACT_TEST_MODE === "true") {
    return { provider: "test" };
  }

  throw new MailerConfigurationError(
    "No email provider configured (RESEND_API_KEY or SMTP_HOST)."
  );
}
