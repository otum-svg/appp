import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Email route ──────────────────────────────────────────────────────────────
app.post("/api/send-email", async (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: "Name, email, and message are required." });
  }

  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    console.error("EMAIL_USER or EMAIL_PASS environment variables are not set");
    return res.status(500).json({ success: false, error: "Email service is not configured on the server." });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"The Glorious Gym Website" <${user}>`,
      to: user,
      replyTo: email,
      subject: `New Contact Form Message from ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#111;color:#fff;border-radius:8px;overflow:hidden;">
          <div style="background:#FF4D00;padding:24px 32px;">
            <h1 style="margin:0;font-size:22px;letter-spacing:2px;">THE GLORIOUS GYM</h1>
            <p style="margin:4px 0 0;opacity:.9;font-size:13px;">New Contact Form Submission</p>
          </div>
          <div style="padding:32px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:10px 0;color:#999;width:100px;">Name</td><td style="padding:10px 0;color:#fff;font-weight:bold;">${name}</td></tr>
              <tr><td style="padding:10px 0;color:#999;">Email</td><td style="padding:10px 0;color:#fff;">${email}</td></tr>
              <tr><td style="padding:10px 0;color:#999;">Phone</td><td style="padding:10px 0;color:#fff;">${phone || "Not provided"}</td></tr>
            </table>
            <div style="margin-top:20px;padding:16px;background:#1a1a1a;border-left:3px solid #FF4D00;border-radius:4px;">
              <p style="margin:0 0 8px;color:#999;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Message</p>
              <p style="margin:0;color:#fff;line-height:1.6;">${message}</p>
            </div>
          </div>
          <div style="padding:16px 32px;background:#0a0a0a;color:#555;font-size:12px;">Sent via The Glorious Gym website contact form</div>
        </div>`,
    });

    res.json({ success: true });
  } catch (err) {
    console.error("Failed to send email:", err);
    res.status(500).json({ success: false, error: "Failed to send email. Please try again." });
  }
});

// ── Static files (pre-built React app) ───────────────────────────────────────
app.use(express.static(path.join(__dirname, "dist")));

// ── SPA fallback — all unmatched routes serve index.html ─────────────────────
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`The Glorious Gym running on port ${PORT}`);
});
