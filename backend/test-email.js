import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

async function testEmail(to) {
  console.log("🧪 Testing Email Configuration.\n");

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    console.log("🔌 Verifying connection.");
    await transporter.verify();
    console.log("✅ Connection verified!\n");

    console.log("📧 Sending test email.");
    const info = await transporter.sendMail({
      from: process.env.SMTP_USER,
      // to: process.env.SALES_EMAIL || process.env.SMTP_USER,
      to,
      subject: "Test email from BT Scaffolds API",
      html: `<p>Test email from BT Scaffolds API at ${new Date().toISOString()}</p>`,
    });

    console.log("✅ Test email sent successfully!");
    console.log("📬 Message ID:", info.messageId);
  } catch (error) {
    console.error("❌ Test failed!", error.message);
    process.exit(1);
  }
}

testEmail();
