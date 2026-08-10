// app/api/websites/[id]/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET Detail 1 Website
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // 👈 WAJIB PAKAI AWAIT
    const [rows]: any = await db.query('SELECT * FROM websites WHERE id = ?', [id]);

    if (rows.length === 0) {
      return NextResponse.json({ error: 'Data tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json({ error: 'Gagal mengambil data' }, { status: 500 });
  }
}

// PUT Update Website
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // 👈 WAJIB PAKAI AWAIT
    const body = await request.json();

    const query = `
      UPDATE websites SET
        company_name = ?, domain_name = ?, whatsapp_number = ?,
        register_domain = ?, hosting_package = ?, domain_price = ?,
        hosting_price = ?, expiration_date = ?, payment_status = ?, notes = ?
      WHERE id = ?
    `;

    const values = [
      body.company_name,
      body.domain_name,
      body.whatsapp_number,
      body.register_domain,
      body.hosting_package,
      body.domain_price,
      body.hosting_price,
      body.expiration_date,
      body.payment_status,
      body.notes,
      id,
    ];

    await db.query(query, values);
    return NextResponse.json({ message: 'Data berhasil diperbarui' });
  } catch (error) {
    return NextResponse.json({ error: 'Gagal memperbarui data' }, { status: 500 });
  }
}

// DELETE Website
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params; // 👈 WAJIB PAKAI AWAIT
    await db.query('DELETE FROM websites WHERE id = ?', [id]);
    return NextResponse.json({ message: 'Data berhasil dihapus' });
  } catch (error) {
    return NextResponse.json({ error: 'Gagal menghapus data' }, { status: 500 });
  }
}