function formatLeadText(lead) {
    return [
        `New Lead — AGI Network`,
        `Name: ${lead.name}`,
        `Email: ${lead.email || 'Not provided'}`,
        `Organization: ${lead.organization} (${lead.organizationType})`,
        `Project Type: ${lead.projectType}`,
        `Timeline: ${lead.timeline}`,
        ``,
        `Message:`,
        lead.message,
    ].join('\n');
}

function normalizeWhatsAppChatId(raw) {
    const value = String(raw || '').trim();
    if (!value) return '';
    if (value.endsWith('@c.us') || value.endsWith('@g.us')) return value;
    const digits = value.replace(/[^\d]/g, '');
    return digits ? `${digits}@c.us` : '';
}

export async function sendEmailNotification(lead) {
    const toEmail = process.env.LEAD_NOTIFY_EMAIL || 'hello@aginetwork.com';
    const subject = `New Research Automation Lead: ${lead.organization || lead.name}`;
    const text = formatLeadText(lead);

    // 1. Brevo (100% free tier: 300 emails/day, works with verified personal email)
    if (process.env.BREVO_API_KEY) {
        try {
            const senderEmail = process.env.BREVO_SENDER_EMAIL || toEmail;
            const res = await fetch('https://api.brevo.com/v3/smtp/email', {
                method: 'POST',
                headers: {
                    'api-key': process.env.BREVO_API_KEY,
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    sender: { name: 'AGI Network', email: senderEmail },
                    to: [{ email: toEmail }],
                    replyTo: lead.email ? { email: lead.email, name: lead.name } : undefined,
                    subject,
                    textContent: text,
                }),
            });
            return { sent: res.ok, provider: 'brevo', status: res.status };
        } catch (error) {
            console.error('Brevo email error:', error);
            return { sent: false, provider: 'brevo', error: error.message };
        }
    }

    // 2. Web3Forms (100% free tier, zero SMTP/DNS setup)
    if (process.env.WEB3FORMS_ACCESS_KEY) {
        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: process.env.WEB3FORMS_ACCESS_KEY,
                    subject,
                    from_name: lead.name,
                    email: lead.email || toEmail,
                    message: text,
                }),
            });
            return { sent: res.ok, provider: 'web3forms', status: res.status };
        } catch (error) {
            console.error('Web3Forms email error:', error);
            return { sent: false, provider: 'web3forms', error: error.message };
        }
    }

    // 3. Resend (free tier: 3,000 emails/month)
    if (process.env.RESEND_API_KEY) {
        try {
            const fromEmail = process.env.RESEND_FROM_EMAIL || 'AGI Network <onboarding@resend.dev>';
            const res = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    from: fromEmail,
                    to: [toEmail],
                    reply_to: lead.email || undefined,
                    subject,
                    text,
                }),
            });
            return { sent: res.ok, provider: 'resend', status: res.status };
        } catch (error) {
            console.error('Resend email error:', error);
            return { sent: false, provider: 'resend', error: error.message };
        }
    }

    return { sent: false, provider: 'none', reason: 'No free email API key configured' };
}

export async function sendOpenWaNotification(lead) {
    const baseUrl = (process.env.OPENWA_API_URL || '').replace(/\/$/, '');
    const chatId = normalizeWhatsAppChatId(process.env.OPENWA_TO);
    const apiKey = process.env.OPENWA_API_KEY || '';
    const sessionId = process.env.OPENWA_SESSION_ID || '';

    if (!baseUrl || !chatId) {
        return { sent: false, reason: 'OPENWA_API_URL or OPENWA_TO not configured' };
    }

    const content = formatLeadText(lead);
    const headers = { 'Content-Type': 'application/json' };
    if (apiKey) {
        headers['X-API-Key'] = apiKey;
        headers['api_key'] = apiKey;
    }

    try {
        // Support both Open-WA Gateway (/api/sessions/{id}/messages/send-text) and Easy API (/sendText)
        const endpoint = sessionId
            ? `${baseUrl}/api/sessions/${encodeURIComponent(sessionId)}/messages/send-text`
            : `${baseUrl}/sendText`;

        const payload = sessionId
            ? { chatId, content }
            : { args: { to: chatId, content } };

        const res = await fetch(endpoint, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload),
        });

        return { sent: res.ok, status: res.status };
    } catch (error) {
        console.error('Open-WA notification error:', error);
        return { sent: false, error: error.message };
    }
}
