const express = require('express');
const router = express.Router();
const { handleMessage } = require('../controllers/messageController');

const VERIFY_TOKEN = process.env.VERIFY_TOKEN;

router.get('/', (req, res) => {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    console.log("🔍 Datos recibidos:");
    console.log("  Mode:", mode);
    console.log("  Token recibido:", token);
    console.log("  Token esperado:", VERIFY_TOKEN);
    console.log("  Challenge:", challenge);

    if (mode && token === VERIFY_TOKEN) {
        console.log("✅ Webhook verificado correctamente");
        res.status(200).send(challenge);
    } else {
        console.log("❌ Token inválido en verificación");
        res.sendStatus(403);
    }
});

router.post('/', (req, res) => {
    console.log("📨 Webhook POST recibido:", JSON.stringify(req.body, null, 2));
    handleMessage(req, res);
});

module.exports = router;
