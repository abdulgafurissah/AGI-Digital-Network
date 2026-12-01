import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const body = await request.json();
        const { email, amount, metadata } = body;

        const https = require('https');

        const params = JSON.stringify({
            email,
            amount: Math.round(amount * 100), // Paystack expects amount in pesewas (lowest currency unit for GHS)
            currency: 'GHS',
            metadata,
            callback_url: `${request.headers.get('origin')}/checkout/success`
        });

        const options = {
            hostname: 'api.paystack.co',
            port: 443,
            path: '/transaction/initialize',
            method: 'POST',
            headers: {
                Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
                'Content-Type': 'application/json'
            }
        };

        return new Promise((resolve, reject) => {
            const req = https.request(options, res => {
                let data = '';

                res.on('data', (chunk) => {
                    data += chunk;
                });

                res.on('end', () => {
                    resolve(NextResponse.json(JSON.parse(data)));
                });
            });

            req.on('error', error => {
                console.error(error);
                resolve(NextResponse.json({ status: false, message: error.message }, { status: 500 }));
            });

            req.write(params);
            req.end();
        });

    } catch (error) {
        console.error('Payment initialization error:', error);
        return NextResponse.json({ status: false, message: 'Internal Server Error' }, { status: 500 });
    }
}
