const BASE = 'https://expresspaygh.com/api';

// ─── Submit order — returns token + checkout URL ──────────────────────────────

export async function expressPaySubmit(params: {
  orderId:     string;
  firstName:   string;
  lastName:    string;
  email:       string;
  phone:       string;
  amountGHS:   number;
  redirectUrl: string;
  ipnUrl:      string;
}): Promise<{ token: string; checkoutUrl: string }> {
  const body = new URLSearchParams({
    'merchant-id':  process.env.EXPRESSPAY_MERCHANT_ID!,
    'api-key':      process.env.EXPRESSPAY_API_KEY!,
    firstname:      params.firstName,
    lastname:       params.lastName,
    email:          params.email,
    phonenumber:    params.phone || '',
    username:       params.email,
    amount:         params.amountGHS.toFixed(2),
    'order-id':     params.orderId,
    'redirect-url': params.redirectUrl,
    'ipn-url':      params.ipnUrl,
    currency:       'GHS',
  });

  const res  = await fetch(`${BASE}/submit.php`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body:    body.toString(),
    cache:   'no-store',
  });

  const data = await res.json() as { status: number; token?: string; message?: string };

  if (data.status !== 1 || !data.token) {
    throw new Error(`ExpressPay submit failed: ${data.message ?? 'unknown error'}`);
  }

  return {
    token:       data.token,
    // URL-encode token to prevent query-string injection if token contains special chars
    checkoutUrl: `${BASE}/checkout.php?token=${encodeURIComponent(data.token)}`,
  };
}

// ─── Query payment status — used to verify IPN authenticity ──────────────────

export async function expressPayQuery(token: string): Promise<{
  result:     number;   // 1 = success · 2 = failed · 3 = pending
  resultText: string;
  orderId:    string;
}> {
  const body = new URLSearchParams({
    'merchant-id': process.env.EXPRESSPAY_MERCHANT_ID!,
    'api-key':     process.env.EXPRESSPAY_API_KEY!,
    token,
  });

  const res  = await fetch(`${BASE}/query.php`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body:    body.toString(),
    cache:   'no-store',
  });

  const data = await res.json() as {
    result:        number;
    'result-text': string;
    'order-id':    string;
  };

  return {
    result:     data.result,
    resultText: data['result-text'],
    orderId:    data['order-id'],
  };
}
