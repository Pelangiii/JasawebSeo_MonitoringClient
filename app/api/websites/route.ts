// app/api/websites/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import crypto from 'crypto';

// GET: Ambil daftar website (dengan fitur pencarian)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || '';

    const query = `
      SELECT * FROM websites 
      WHERE company_name LIKE ? OR domain_name LIKE ? 
      ORDER BY expiration_date ASC
    `;
    
    const [rows] = await db.query(query, [`%${search}%`, `%${search}%`]);
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Gagal mengambil data' }, { status: 500 });
  }
}

// POST: Tambah website client baru
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const id = crypto.randomUUID();

    const query = `
      INSERT INTO websites (
        id, company_name, domain_name, whatsapp_number, 
        register_domain, hosting_package, domain_price, 
        hosting_price, expiration_date, payment_status, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      id,
      body.company_name,
      body.domain_name,
      body.whatsapp_number,
      body.register_domain || '',
      body.hosting_package || '',
      body.domain_price || 0,
      body.hosting_price || 0,
      body.expiration_date,
      body.payment_status || 'Pending',
      body.notes || '',
    ];

    await db.query(query, values);
    return NextResponse.json({ message: 'Berhasil menambah website', id }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Gagal menyimpan data' }, { status: 500 });
  }
}