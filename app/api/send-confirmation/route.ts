import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ConfirmationRequest {
  orderId: string;
  email: string;
  fullName: string;
  items: { product_name: string; quantity: number; product_price: number }[];
  total: number;
  address: string;
  paymentMethod: string;
}

export async function POST(request: Request) {
  try {
    const body: ConfirmationRequest = await request.json();
    const { orderId, email, fullName, items, total, address, paymentMethod } = body;

    if (!email || !orderId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Use SMTP options from environment variables (e.g. Gmail App Password, SendGrid, Resend, etc.)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Build the items table rows
    const itemRows = items
      .map(
        (item) =>
          `<tr>
            <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;font-size:14px;color:#333">${item.product_name}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;font-size:14px;color:#666;text-align:center">${item.quantity}</td>
            <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;font-size:14px;color:#E2540A;font-weight:600;text-align:right">₹${item.product_price.toLocaleString("en-IN")}</td>
          </tr>`
      )
      .join("");

    // Email HTML template
    const html = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
    <body style="margin:0;padding:0;background:#f5f5f0;font-family:'Segoe UI',Roboto,sans-serif">
      <div style="max-width:560px;margin:0 auto;padding:32px 16px">

        <!-- Header -->
        <div style="background:linear-gradient(135deg,#E2540A,#F97316);border-radius:16px 16px 0 0;padding:32px;text-align:center">
          <div style="width:48px;height:48px;background:rgba(255,255,255,0.2);border-radius:12px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:12px">
            <span style="font-size:24px">🌿</span>
          </div>
          <h1 style="color:white;font-size:24px;margin:0 0 4px">Order Confirmed!</h1>
          <p style="color:rgba(255,255,255,0.85);font-size:14px;margin:0">Thank you for choosing eco-friendly, ${fullName.split(" ")[0]}!</p>
        </div>

        <!-- Body -->
        <div style="background:white;padding:28px;border-radius:0 0 16px 16px;box-shadow:0 4px 12px rgba(0,0,0,0.05)">

          <!-- Order ID -->
          <div style="background:#FAF9F7;border:1px solid #f0f0f0;border-radius:12px;padding:16px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:13px;color:#888">Order ID</span>
            <span style="font-family:monospace;font-weight:700;font-size:14px;color:#333">${orderId}</span>
          </div>

          <!-- Items -->
          <h3 style="font-size:13px;color:#888;text-transform:uppercase;letter-spacing:1px;margin:0 0 12px">Items Ordered</h3>
          <table style="width:100%;border-collapse:collapse;margin-bottom:20px">
            <thead>
              <tr style="background:#FAF9F7">
                <th style="padding:8px 12px;text-align:left;font-size:12px;color:#888;font-weight:600">Product</th>
                <th style="padding:8px 12px;text-align:center;font-size:12px;color:#888;font-weight:600">Qty</th>
                <th style="padding:8px 12px;text-align:right;font-size:12px;color:#888;font-weight:600">Price</th>
              </tr>
            </thead>
            <tbody>${itemRows}</tbody>
            <tfoot>
              <tr>
                <td colspan="2" style="padding:12px;font-weight:700;font-size:15px;color:#333">Total</td>
                <td style="padding:12px;font-weight:700;font-size:18px;color:#E2540A;text-align:right">₹${total.toLocaleString("en-IN")}</td>
              </tr>
            </tfoot>
          </table>

          <!-- Delivery & Payment -->
          <div style="display:flex;gap:12px;margin-bottom:20px">
            <div style="flex:1;background:#ECFDF5;border:1px solid #D1FAE5;border-radius:12px;padding:14px">
              <p style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 4px">Delivering to</p>
              <p style="font-size:13px;color:#333;font-weight:600;margin:0">${address}</p>
            </div>
            <div style="flex:1;background:#FFF7ED;border:1px solid #FED7AA;border-radius:12px;padding:14px">
              <p style="font-size:11px;color:#888;text-transform:uppercase;letter-spacing:0.5px;margin:0 0 4px">Payment</p>
              <p style="font-size:13px;color:#333;font-weight:600;margin:0">${paymentMethod}</p>
            </div>
          </div>

          <!-- Eco Impact -->
          <div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:12px;padding:16px;text-align:center">
            <p style="font-size:20px;margin:0 0 4px">🌳</p>
            <p style="font-size:13px;color:#166534;font-weight:600;margin:0">You planted a tree with this order!</p>
            <p style="font-size:12px;color:#4ADE80;margin:4px 0 0">Your purchase supports sustainable farming and reduces plastic waste.</p>
          </div>

          <!-- Delivery timeline -->
          <p style="text-align:center;font-size:12px;color:#888;margin:20px 0 0">
            📦 Estimated delivery: <strong style="color:#333">3–5 business days</strong>
          </p>
        </div>

        <!-- Footer -->
        <div style="text-align:center;padding:20px 0">
          <p style="font-size:12px;color:#aaa;margin:0">© 2024 Ecoyaan · Making India greener, one order at a time.</p>
        </div>

      </div>
    </body>
    </html>`;

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Ecoyaan Orders" <noreply@ecoyaan.com>',
      to: email,
      subject: `🌿 Order Confirmed — ${orderId}`,
      html,
    });

    return NextResponse.json({
      success: true,
      messageId: info.messageId,
    });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json(
      { error: "Failed to send confirmation email" },
      { status: 500 }
    );
  }
}
