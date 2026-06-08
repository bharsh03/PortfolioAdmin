import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import connectDB from '@/lib/mongodb';
import Portfolio from '@/lib/models/Portfolio';
import { defaultPortfolioData } from '@/lib/defaultData';

async function isAuthenticated() {
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token')?.value;
    if (!token) return false;
    const payload = await verifyToken(token);
    return payload?.role === 'admin';
}

async function getOrCreate() {
    await connectDB();
    let doc = await Portfolio.findOne();
    if (!doc) {
        doc = await Portfolio.create(defaultPortfolioData);
    }
    return doc;
}

export async function GET() {
    if (!(await isAuthenticated())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const doc = await getOrCreate();
    return NextResponse.json(doc);
}

export async function PUT(req) {
    if (!(await isAuthenticated())) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    try {
        const body = await req.json();
        // Strip immutable/meta fields so Mongoose doesn't reject the assignment
        const { _id, __v, createdAt, updatedAt, ...safeBody } = body;
        await connectDB();
        let doc = await Portfolio.findOne();
        if (!doc) {
            doc = await Portfolio.create(safeBody);
        } else {
            Object.assign(doc, safeBody);
            doc.markModified('profile');
            doc.markModified('projects');
            doc.markModified('services');
            doc.markModified('tools');
            doc.markModified('infoList');
            await doc.save();
        }
        return NextResponse.json({ success: true, data: doc });
    } catch (err) {
        console.error('Portfolio save error:', err);
        return NextResponse.json({ error: err.message || 'Save failed' }, { status: 500 });
    }
}
