import { NextResponse } from 'next/server';
import { requireAdminSession } from '@/lib/apiHelpers';
import { getLeads, saveLead, deleteLead } from '@/lib/researchData';
import { sendEmailNotification, sendOpenWaNotification } from '@/lib/notifications';

export async function GET() {
    const denied = await requireAdminSession();
    if (denied) return denied;
    const leads = await getLeads();
    return NextResponse.json(leads);
}

export async function POST(request) {
    try {
        const body = await request.json();
        const name = String(body.name || '').trim();
        const email = String(body.email || '').trim();
        const organization = String(body.organization || '').trim();
        const organizationType = String(body.organizationType || '').trim();
        const projectType = String(body.projectType || '').trim();
        const timeline = String(body.timeline || '').trim();
        const message = String(body.message || '').trim();

        if (!name || !organization || !message) {
            return NextResponse.json(
                { error: 'Please provide your name, organization, and project details.' },
                { status: 400 }
            );
        }

        const leadPayload = {
            name,
            email,
            organization,
            organizationType: organizationType || 'Other',
            projectType: projectType || 'Sample Report',
            timeline: timeline || 'Flexible',
            message,
            status: 'new',
        };

        const saved = await saveLead(leadPayload);

        const [emailResult, whatsappResult] = await Promise.all([
            sendEmailNotification(saved),
            sendOpenWaNotification(saved),
        ]);

        const updated = await saveLead({
            ...saved,
            notifications: {
                email: emailResult,
                whatsapp: whatsappResult,
            },
        });

        return NextResponse.json({
            success: true,
            lead: updated,
            emailSent: emailResult.sent,
            whatsappSent: whatsappResult.sent,
        });
    } catch (error) {
        console.error('Lead submission error:', error);
        return NextResponse.json({ error: 'Failed to submit inquiry.' }, { status: 500 });
    }
}

export async function PATCH(request) {
    const denied = await requireAdminSession();
    if (denied) return denied;

    const body = await request.json();
    if (!body.id) {
        return NextResponse.json({ error: 'Lead ID required' }, { status: 400 });
    }
    const leads = await getLeads();
    const existing = leads.find((l) => Number(l.id) === Number(body.id));
    if (!existing) {
        return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    }
    const updated = await saveLead({
        ...existing,
        status: body.status || existing.status,
    });
    return NextResponse.json(updated);
}

export async function DELETE(request) {
    const denied = await requireAdminSession();
    if (denied) return denied;

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
        return NextResponse.json({ error: 'ID required' }, { status: 400 });
    }
    await deleteLead(id);
    return NextResponse.json({ success: true });
}
