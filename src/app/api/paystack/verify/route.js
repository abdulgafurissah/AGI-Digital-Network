import { NextResponse } from 'next/server';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const reference = searchParams.get('reference');

    if (!reference) {
        return NextResponse.json({ status: false, message: 'Reference is required' }, { status: 400 });
    }

    const https = require('https');

    const options = {
        hostname: 'api.paystack.co',
        port: 443,
        path: `/transaction/verify/${reference}`,
        method: 'GET',
        headers: {
            Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`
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

        req.end();
    });
}
