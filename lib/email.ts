import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// VULN-01 fix — escape all user-controlled data before HTML interpolation
function h(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
}

const FROM = process.env.EMAIL_FROM           ?? 'orders@setorshub.com';
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://setorshub.com';

// ─── Order confirmation — sent to customer ────────────────────────────────────
export async function sendOrderConfirmation(
  customerEmail: string,
  metadata: {
    customerName:    string;
    items:           Array<{ name: string; qty: number; unitPrice: number; currency: string }>;
    shippingAddress: { line1: string; city: string; country: string };
  }
): Promise<void> {
  const itemRows = metadata.items
    .map(i => `<tr>
      <td style="padding:6px 0;font-size:14px;">${h(i.name)}</td>
      <td style="padding:6px 0;font-size:14px;text-align:center;">${h(i.qty)}</td>
      <td style="padding:6px 0;font-size:14px;text-align:right;">${h(i.currency)} ${(i.unitPrice * i.qty).toFixed(2)}</td>
    </tr>`)
    .join('');

  try {
    await resend.emails.send({
      from:    FROM,
      to:      customerEmail,
      subject: "Your Setor's Hub order is confirmed",
      html: `
        <div style="font-family:'DM Sans',system-ui,sans-serif;max-width:560px;margin:0 auto;color:#05253D;">
          <div style="background:#0B3D5E;padding:32px 40px;border-radius:8px 8px 0 0;">
            <h1 style="color:#fff;font-size:22px;margin:0;">Setor's Hub</h1>
            <p style="color:rgba(255,255,255,0.7);margin:6px 0 0;font-size:14px;">Order Confirmed</p>
          </div>
          <div style="background:#fff;padding:32px 40px;border-radius:0 0 8px 8px;border:1px solid #D4F0E8;border-top:none;">
            <p style="font-size:15px;margin-top:0;">Hi ${h(metadata.customerName)},</p>
            <p style="font-size:14px;color:#05253D;line-height:1.6;">
              Your order has been received and is being prepared.
              We'll notify you when it ships.
            </p>

            <table style="width:100%;border-collapse:collapse;margin:20px 0;">
              <thead>
                <tr style="border-bottom:1px solid #D4F0E8;">
                  <th style="text-align:left;padding:6px 0;font-size:12px;color:#8BA8B8;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;">Item</th>
                  <th style="text-align:center;padding:6px 0;font-size:12px;color:#8BA8B8;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;">Qty</th>
                  <th style="text-align:right;padding:6px 0;font-size:12px;color:#8BA8B8;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;">Total</th>
                </tr>
              </thead>
              <tbody>${itemRows}</tbody>
            </table>

            <div style="background:#E0F4EE;border-radius:6px;padding:14px 16px;margin:20px 0;">
              <p style="margin:0;font-size:13px;color:#0B3D5E;">
                <strong>Shipping to:</strong><br/>
                ${h(metadata.shippingAddress.line1)}, ${h(metadata.shippingAddress.city)}, ${h(metadata.shippingAddress.country)}
              </p>
            </div>

            <p style="font-size:13px;color:#8BA8B8;margin-top:24px;">
              Questions? Reply to this email or visit
              <a href="${h(SITE)}" style="color:#2ABFA3;">${h(SITE)}</a>
            </p>
          </div>
        </div>
      `,
    });
  } catch (err) {
    // Rule 8 — email failure must never crash the payment flow
    console.error('[email] sendOrderConfirmation failed:', err);
  }
}

// ─── Admin notification — sent to Setor ──────────────────────────────────────
export async function sendAdminNotification(
  adminEmail: string,
  metadata: {
    customerName:  string;
    customerEmail: string;
    items:         Array<{ name: string; qty: number }>;
  }
): Promise<void> {
  const itemList = metadata.items
    .map(i => `• ${h(i.name)} × ${h(i.qty)}`)
    .join('<br/>');

  try {
    await resend.emails.send({
      from:    FROM,
      to:      adminEmail,
      subject: `New order from ${h(metadata.customerName)}`,
      html: `
        <div style="font-family:'DM Sans',system-ui,sans-serif;max-width:480px;margin:0 auto;color:#05253D;">
          <h2 style="color:#0B3D5E;">New Order Received</h2>
          <p><strong>Customer:</strong> ${h(metadata.customerName)} (${h(metadata.customerEmail)})</p>
          <p><strong>Items:</strong><br/>${itemList}</p>
          <p style="margin-top:20px;">
            <a href="${SITE}/admin/orders" style="background:#0B3D5E;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;font-size:14px;">
              View in Dashboard
            </a>
          </p>
        </div>
      `,
    });
  } catch (err) {
    console.error('[email] sendAdminNotification failed:', err);
  }
}
