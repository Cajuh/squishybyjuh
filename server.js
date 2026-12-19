/**
 * Squishys by Juh - Backend Server
 * Mercado Pago Pix integration for VIP Squishy unlock
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { MercadoPagoConfig, Payment } = require('mercadopago');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Mercado Pago
let mercadoPagoClient = null;
let paymentApi = null;

if (process.env.MP_ACCESS_TOKEN) {
  try {
    mercadoPagoClient = new MercadoPagoConfig({
      accessToken: process.env.MP_ACCESS_TOKEN,
      options: { timeout: 5000 }
    });
    paymentApi = new Payment(mercadoPagoClient);
    console.log('Mercado Pago initialized successfully');
  } catch (error) {
    console.error('Failed to initialize Mercado Pago:', error.message);
  }
} else {
  console.warn('MP_ACCESS_TOKEN not set - Pix payments will not work');
}

app.use(cors());
app.use(express.json());
app.use(express.raw({ type: 'application/json' }));
app.use(express.static(path.join(__dirname, 'public')));

// In-memory storage for payment tracking
const paymentStore = new Map();

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', mercadoPago: !!paymentApi });
});

// Create Pix payment for VIP Squishy
app.post('/api/payments/create-pix', async (req, res) => {
  if (!paymentApi) {
    return res.status(503).json({
      error: 'Mercado Pago not configured',
      message: 'MP_ACCESS_TOKEN not set on server'
    });
  }

  try {
    const { externalReference } = req.body;

    const paymentData = {
      transaction_amount: 16.00,
      description: 'VipSquishy - Desbloquear todos os 66 squishys + 5 dourados',
      payment_method_id: 'pix',
      payer: {
        email: `player_${Date.now()}@squishysbyjuh.local`,
        first_name: 'Jogador',
        last_name: 'Squishy'
      },
      external_reference: externalReference || `vip_${Date.now()}`,
      notification_url: `${process.env.WEBHOOK_URL || 'http://localhost:3000'}/api/payments/webhook`,
      metadata: {
        product: 'vip_squishy',
        squishys_total: 66,
        golden_squishys: 5
      }
    };

    const payment = await paymentApi.create({ body: paymentData });

    paymentStore.set(payment.id, {
      id: payment.id,
      status: payment.status,
      status_detail: payment.status_detail,
      pix_code: payment.point_of_interaction?.transaction_data?.qr_code,
      pix_qr_code_base64: payment.point_of_interaction?.transaction_data?.qr_code_base64,
      created_at: new Date().toISOString(),
      external_reference: payment.external_reference
    });

    console.log(`Pix payment created: ${payment.id} - R$ 16,00`);

    res.json({
      success: true,
      paymentId: payment.id,
      pixCode: payment.point_of_interaction?.transaction_data?.qr_code,
      qrCodeBase64: payment.point_of_interaction?.transaction_data?.qr_code_base64,
      status: payment.status,
      expiresAt: payment.date_of_expiration,
      message: 'Pagamento Pix criado! Copie o código e pague no seu banco.'
    });

  } catch (error) {
    console.error('Error creating Pix payment:', error);
    res.status(500).json({
      error: 'Failed to create payment',
      message: error.message
    });
  }
});

// Check payment status (polling endpoint)
app.get('/api/payments/status/:paymentId', async (req, res) => {
  const { paymentId } = req.params;

  const stored = paymentStore.get(paymentId);
  if (stored) {
    return res.json({
      success: true,
      paymentId: stored.id,
      status: stored.status,
      statusDetail: stored.status_detail,
      pixCode: stored.pix_code,
      isApproved: stored.status === 'approved'
    });
  }

  if (paymentApi) {
    try {
      const payment = await paymentApi.get({ id: paymentId });
      const updated = {
        id: payment.id,
        status: payment.status,
        status_detail: payment.status_detail,
        pix_code: payment.point_of_interaction?.transaction_data?.qr_code,
        updated_at: new Date().toISOString()
      };
      paymentStore.set(paymentId, updated);

      return res.json({
        success: true,
        paymentId: payment.id,
        status: payment.status,
        statusDetail: payment.status_detail,
        pixCode: payment.point_of_interaction?.transaction_data?.qr_code,
        isApproved: payment.status === 'approved'
      });
    } catch (error) {
      console.error('Error fetching payment:', error);
    }
  }

  res.status(404).json({
    success: false,
    error: 'Payment not found',
    paymentId
  });
});

// Mercado Pago Webhook
app.post('/api/payments/webhook', async (req, res) => {
  res.status(200).send('OK');

  try {
    const notification = req.body;
    console.log('Webhook received:', notification.type, notification.data?.id);

    if (notification.type === 'payment' && notification.data?.id) {
      const paymentId = notification.data.id;

      if (paymentApi) {
        const payment = await paymentApi.get({ id: paymentId });

        const updated = {
          id: payment.id,
          status: payment.status,
          status_detail: payment.status_detail,
          pix_code: payment.point_of_interaction?.transaction_data?.qr_code,
          external_reference: payment.external_reference,
          updated_at: new Date().toISOString(),
          approved_at: payment.status === 'approved' ? new Date().toISOString() : null
        };

        paymentStore.set(paymentId, updated);

        if (payment.status === 'approved') {
          console.log(`Payment APPROVED: ${paymentId} - VIP Squishy unlocked!`);
        }
      }
    }
  } catch (error) {
    console.error('Webhook processing error:', error);
  }
});

// Get all payments (admin/debug)
app.get('/api/payments', (req, res) => {
  const payments = Array.from(paymentStore.values()).map(p => ({
    id: p.id,
    status: p.status,
    amount: 16.00,
    created: p.created_at,
    approved: p.approved_at
  }));
  res.json({ payments });
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║  Squishys by Juh - Server Running                         ║
║  http://localhost:${PORT}                                   ║
║  Mercado Pago: ${paymentApi ? 'Connected' : 'Not configured'}                            ║
║  Webhook URL: ${process.env.WEBHOOK_URL || 'http://localhost:3000'}/api/payments/webhook  ║
╚═══════════════════════════════════════════════════════════╝
  `);
});