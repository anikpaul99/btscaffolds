import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Email transporter configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify email config on startup
transporter.verify((error, success) => {
  if (error) {
    console.error("Email configuration error:", error);
  } else {
    console.log("✅ Email server is ready to send messages");
  }
});

// POST /api/send-quote
app.post("/api/send-quote", async (req, res) => {
  try {
    const { customer, project, quote, mapSnapshot } = req.body;

    console.log("📧 Received quote request");
    console.log("📊 Customer:", customer?.name);
    console.log("📐 Linear Metres:", project?.linearMetres);
    console.log("🗺️  Map snapshot:", mapSnapshot ? `${Math.round(mapSnapshot.length / 1024)}KB` : "Not included");

    if (!customer || !project || !quote) {
      return res
        .status(400)
        .json({ success: false, message: "Missing required fields" });
    }

    // Build the email HTML
    const emailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width,initial-scale=1">
        <style>
          body { 
            font-family: Arial, sans-serif; 
            line-height: 1.6; 
            color: #333;
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
          }
          .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
          }
          .header {
            background: #FF792D;
            color: #fff;
            padding: 24px;
            text-align: center;
          }
          .header h1 {
            margin: 0 0 8px 0;
            font-size: 24px;
          }
          .header p {
            margin: 0;
            font-size: 14px;
            opacity: 0.9;
          }
          .section {
            padding: 20px;
            border-bottom: 1px solid #eee;
          }
          .section h3 {
            color: #FF792D;
            margin: 0 0 12px 0;
            font-size: 18px;
          }
          .info-row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            border-bottom: 1px solid #f1f1f1;
          }
          .info-row:last-child {
            border-bottom: none;
          }
          .info-label {
            color: #666;
            font-weight: 500;
          }
          .info-value {
            color: #333;
            font-weight: 600;
          }
          .price-highlight {
            background: #fff3e0;
            padding: 16px;
            border-radius: 8px;
            text-align: center;
            margin: 12px 0;
          }
          .price-highlight .amount {
            font-size: 28px;
            font-weight: 700;
            color: #FF792D;
            margin: 0;
          }
          .price-highlight .note {
            font-size: 12px;
            color: #666;
            margin: 4px 0 0 0;
          }
          .map-section {
            padding: 20px;
            background: #f9f9f9;
            text-align: center;
          }
          .map-image {
            max-width: 100%;
            height: auto;
            border-radius: 8px;
            border: 2px solid #FF792D;
            margin-top: 12px;
            display: block;
            margin-left: auto;
            margin-right: auto;
          }
          .footer {
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #999;
            background: #f5f5f5;
          }
          .total-row {
            border-top: 2px solid #FF792D !important;
            padding-top: 12px !important;
            margin-top: 8px;
            font-size: 16px;
          }
          .cta-section {
            background: #f0f7ff;
            padding: 20px;
            border-left: 4px solid #FF792D;
          }
          .cta-section p {
            margin: 0;
            color: #333;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <!-- Header -->
          <div class="header">
            <h1>🏗️ New Scaffold Quote Request</h1>
            <p>BT Scaffolds Quote System</p>
          </div>

          <!-- Customer Details -->
          <div class="section">
            <h3>📋 Customer Details</h3>
            <div class="info-row">
              <span class="info-label">Name:</span>
              <span class="info-value">${customer.name || "N/A"}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Email:</span>
              <span class="info-value">${customer.email || "N/A"}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Phone:</span>
              <span class="info-value">${customer.phone || "N/A"}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Address:</span>
              <span class="info-value">${customer.address || "Not provided"}</span>
            </div>
          </div>

          <!-- Project Details -->
          <div class="section">
            <h3>🏗️ Project Details</h3>
            <div class="info-row">
              <span class="info-label">Linear Metres:</span>
              <span class="info-value">${project.linearMetres || 0} m</span>
            </div>
            <div class="info-row">
              <span class="info-label">Height:</span>
              <span class="info-value">${project.height || 0} m</span>
            </div>
            <div class="info-row">
              <span class="info-label">Total SQM:</span>
              <span class="info-value">${project.sqm || 0} m²</span>
            </div>
            <div class="info-row">
              <span class="info-label">Weekly Hire:</span>
              <span class="info-value">${project.weeklyHire || 0} week(s)</span>
            </div>
          </div>

          <!-- Quote Estimate -->
          <div class="section">
            <h3>💰 Quote Estimate</h3>
            <div class="price-highlight">
              <p class="amount">$${(quote.minPrice || 0).toLocaleString()} - $${(quote.maxPrice || 0).toLocaleString()}</p>
              <p class="note">GST Inclusive Price Range</p>
            </div>
            
            <div class="info-row">
              <span class="info-label">Rate per SQM:</span>
              <span class="info-value">$${quote.ratePerSqm || 0}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Labour:</span>
              <span class="info-value">$${(quote.labour || 0).toLocaleString()}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Weekly Hire Total:</span>
              <span class="info-value">$${(quote.totalWeeklyHire || 0).toLocaleString()}</span>
            </div>
            <div class="info-row">
              <span class="info-label">Transport:</span>
              <span class="info-value">$${(quote.transport || 0).toLocaleString()}</span>
            </div>
            <div class="info-row total-row">
              <span class="info-label">GST Inclusive Total:</span>
              <span class="info-value">$${(quote.gstInclusive || 0).toLocaleString()}</span>
            </div>
          </div>

          ${mapSnapshot ? `
          <!-- Building Drawing -->
          <div class="map-section">
            <h3 style="color: #FF792D; margin: 0 0 12px 0;">🗺️ Building Drawing</h3>
            <p style="color: #666; font-size: 14px; margin: 0 0 12px 0;">
              Satellite view with customer's drawn perimeter
            </p>
            <img 
              src="cid:mapImage" 
              alt="Building perimeter drawing" 
              class="map-image"
            />
          </div>
          ` : `
          <!-- No Map Snapshot -->
          <div class="section">
            <h3>🗺️ Building Drawing</h3>
            <p style="color: #999; font-style: italic;">Map snapshot not available</p>
          </div>
          `}

          <!-- Next Steps -->
          <div class="cta-section">
            <h3 style="color: #FF792D; margin: 0 0 8px 0;">📞 Next Steps</h3>
            <p>
              Please contact <strong>${customer.name || "customer"}</strong> 
              at <strong>${customer.phone || "N/A"}</strong> to schedule a site visit 
              and finalize the quote.
            </p>
          </div>

          <!-- Footer -->
          <div class="footer">
            <p>This is an automated quote request from BT Scaffolds</p>
            <p>© ${new Date().getFullYear()} BT Scaffolds. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Prepare attachments array
    const attachments = [];
    
    // If map snapshot exists, add it as an attachment
    if (mapSnapshot && mapSnapshot.startsWith('data:image')) {
      try {
        // Extract base64 data
        const matches = mapSnapshot.match(/^data:image\/(png|jpeg|jpg);base64,(.+)$/);
        if (matches && matches[2]) {
          attachments.push({
            filename: 'building-map.jpg',
            content: matches[2],
            encoding: 'base64',
            cid: 'mapImage' // Content ID for inline embedding
          });
          console.log("✅ Map snapshot prepared as email attachment");
        }
      } catch (err) {
        console.error("⚠️ Error processing map snapshot:", err);
      }
    }

    const mailOptions = {
      from: process.env.SMTP_USER,
      // to: "sales@btscaffolds.com.au", // ⭐ PRODUCTION: Send to sales
      to: customer.email,           // ⭐ TESTING ONLY: Uncomment for testing
      subject: `🏗️ New Scaffold Quote Request from ${customer.name || "Unknown"}`,
      html: emailHTML,
      attachments: attachments
    };

    console.log("📤 Sending email to:", mailOptions.to);

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully:", info.messageId);

    res.status(200).json({
      success: true,
      message: "Quote sent successfully",
      messageId: info.messageId,
    });

  } catch (error) {
    console.error("❌ Error sending quote:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send quote",
      error: error.message,
    });
  }
});

// Health check
app.get("/api/health", (req, res) =>
  res.json({ status: "ok", timestamp: new Date().toISOString() })
);

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📧 Email endpoint: http://localhost:${PORT}/api/send-quote`);
  console.log(`📬 Emails will be sent to: sales@btscaffolds.com.au`);
});