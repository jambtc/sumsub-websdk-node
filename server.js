import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import crypto from 'crypto';
import axios from 'axios';

dotenv.config();

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Funzione per generare la firma HMAC SHA256
function createSignature(secretKey, ts, method, path, body = '') {
    const stringToSign = ts + method.toUpperCase() + path + body;
    return crypto.createHmac('sha256', secretKey).update(stringToSign).digest('hex');
}

// API per ottenere un token Sumsub valido per WebSDK
app.post('/api/token', async (req, res) => {
    const { externalUserId } = req.body;

    const ts = Math.floor(Date.now() / 1000).toString();
    const method = 'POST';
    const path = '/resources/accessTokens/sdk';
    const body = JSON.stringify({
        userId: externalUserId,
        levelName: process.env.SUMSUB_LEVEL_NAME,
    });

    const signature = createSignature(process.env.SUMSUB_SECRET_KEY, ts, method, path, body);

    try {
        const response = await axios.post(
            `https://api.sumsub.com${path}`,
            JSON.parse(body),
            {
                headers: {
                    'Content-Type': 'application/json',
                    'X-App-Token': process.env.SUMSUB_APP_TOKEN,
                    'X-App-Access-Ts': ts,
                    'X-App-Access-Sig': signature,
                },
            }
        );

        res.json({ token: response.data.token });
    } catch (error) {
        console.error('Error from Sumsub:', error.response?.data || error.message);
        res.status(500).json({ error: 'Token generation failed' });
    }
});

app.listen(port, () => {
    console.log(`✅ Server ready at http://localhost:${port}`);
});
