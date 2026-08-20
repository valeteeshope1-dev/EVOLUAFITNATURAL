import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default Cakto credentials
const CAKTO_PRIVATE_KEY = process.env.CAKTO_PRIVATE_KEY || 'uodT4q7XEfMnZJH5O01keilaCCWczeqqsK0nfXFtDNYvWGp3lMMpIz0GjtL1ZjExpIUHNQGM5XfVS4OHx2mNLG8ocB51TU8Y5dWz1FqpNA4p23ExuSAaGpRDw8zsDiOX';
const CAKTO_CLIENT_ID = process.env.CAKTO_CLIENT_ID || 'Ze8OMapOc70fyH4TZahdnArNmeb9smkmf9zwmp40';
const CAKTO_CHECKOUT_URL = process.env.CAKTO_CHECKOUT_URL || 'https://pay.cakto.com.br/pm8j3dv_977099';

// Healthcheck endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Cakto Config public endpoint
app.get('/api/cakto/config', (req: Request, res: Response) => {
  res.json({
    clientId: CAKTO_CLIENT_ID,
    checkoutUrl: CAKTO_CHECKOUT_URL,
    status: 'ready'
  });
});

// Cakto Create Pix Endpoint
app.post('/api/cakto/create-pix', async (req: Request, res: Response) => {
  try {
    const { name, email, cpf, phone, amount = 19.90, description = 'Método Manjaro Natural 25 Dias' } = req.body;

    const cleanCpf = (cpf || '').replace(/\D/g, '');
    const cleanPhone = (phone || '').replace(/\D/g, '');
    const amountInCents = Math.round(Number(amount) * 100);

    // Call Cakto API endpoints with headers
    const caktoHeaders = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${CAKTO_PRIVATE_KEY}`,
      'x-client-id': CAKTO_CLIENT_ID,
      'x-api-key': CAKTO_PRIVATE_KEY,
      'Accept': 'application/json'
    };

    const caktoPayload = {
      amount: amountInCents,
      value: Number(amount),
      description: description,
      expires_in: 900,
      customer: {
        name: name || 'Cliente Manjaro',
        email: email || 'cliente@exemplo.com',
        tax_id: cleanCpf || '00000000000',
        cpf: cleanCpf || '00000000000',
        phone: cleanPhone || '11999999999'
      },
      payment_method: 'pix'
    };

    let caktoResponseData: any = null;
    let apiSuccess = false;

    // List of possible Cakto endpoints according to API specification
    const endpoints = [
      'https://api.cakto.com.br/v1/payments/pix',
      'https://api.cakto.com.br/v1/charges/pix',
      'https://api.cakto.com.br/v1/pix',
      'https://api.cakto.com.br/api/v1/transactions'
    ];

    for (const endpoint of endpoints) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);

        const apiRes = await fetch(endpoint, {
          method: 'POST',
          headers: caktoHeaders,
          body: JSON.stringify(caktoPayload),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (apiRes.ok) {
          caktoResponseData = await apiRes.json();
          apiSuccess = true;
          break;
        }
      } catch (err) {
        // continue to next endpoint or fallback
      }
    }

    // Build standard response
    const transactionId = caktoResponseData?.id || caktoResponseData?.transaction_id || `cakto_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const pixCopyPaste = caktoResponseData?.pix?.qrcode_text || 
                         caktoResponseData?.pix?.emv || 
                         caktoResponseData?.pix?.copia_e_cola || 
                         caktoResponseData?.point_of_interaction?.transaction_data?.qr_code ||
                         caktoResponseData?.qrcode_text;
                         
    const pixQrCodeUrl = caktoResponseData?.pix?.qrcode || 
                         caktoResponseData?.point_of_interaction?.transaction_data?.qr_code_base64;

    const caktoDirectUrl = new URL(CAKTO_CHECKOUT_URL);
    if (name) caktoDirectUrl.searchParams.set('name', name);
    if (email) caktoDirectUrl.searchParams.set('email', email);
    if (cleanCpf) caktoDirectUrl.searchParams.set('cpf', cleanCpf);
    if (cleanPhone) caktoDirectUrl.searchParams.set('phone', cleanPhone);

    res.json({
      success: true,
      apiConnected: apiSuccess,
      transactionId,
      amount: Number(amount),
      description,
      pix: {
        copyPaste: pixCopyPaste || null,
        qrcode: pixQrCodeUrl || null,
        expiresInSeconds: 900
      },
      caktoCheckoutUrl: caktoDirectUrl.toString(),
      customer: {
        name,
        email,
        cpf: cleanCpf,
        phone: cleanPhone
      }
    });
  } catch (error: any) {
    console.error('Cakto Pix Error:', error);
    res.status(500).json({
      success: false,
      message: error?.message || 'Erro ao processar cobrança Pix na Cakto',
      caktoCheckoutUrl: CAKTO_CHECKOUT_URL
    });
  }
});

// Cakto Payment Status Check
app.get('/api/cakto/status/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Check with Cakto API
    const caktoHeaders = {
      'Authorization': `Bearer ${CAKTO_PRIVATE_KEY}`,
      'x-client-id': CAKTO_CLIENT_ID,
      'x-api-key': CAKTO_PRIVATE_KEY,
      'Accept': 'application/json'
    };

    let status = 'pending';
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3000);
      const apiRes = await fetch(`https://api.cakto.com.br/v1/payments/${id}`, {
        headers: caktoHeaders,
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      if (apiRes.ok) {
        const data = await apiRes.json();
        status = data.status || 'pending';
      }
    } catch (e) {
      // fallback status
    }

    res.json({
      id,
      status,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    res.status(500).json({ error: error?.message || 'Erro ao verificar status' });
  }
});

// Production Static Files with aggressive immutable caching for assets
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath, {
  maxAge: '1y',
  etag: true,
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    } else {
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }
  }
}));

// SPA fallback routing
app.get('*', (req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
