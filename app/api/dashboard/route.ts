import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    // 1. Total Website
    const [totalRows]: any = await db.query('SELECT COUNT(*) as total FROM websites');
    
    // 2. Status Pembayaran
    const [lunasRows]: any = await db.query("SELECT COUNT(*) as total FROM websites WHERE payment_status = 'Lunas'");
    const [pendingRows]: any = await db.query("SELECT COUNT(*) as total FROM websites WHERE payment_status = 'Pending'");
    const [expiredRows]: any = await db.query("SELECT COUNT(*) as total FROM websites WHERE payment_status = 'Expired'");

    // 3. Ambil 5 website yang mau expired paling dekat
    const [upcomingExpired]: any = await db.query(
      "SELECT id, company_name, domain_name, expiration_date, payment_status FROM websites ORDER BY expiration_date ASC LIMIT 5"
    );

    return NextResponse.json({
      stats: {
        totalWebsites: totalRows[0].total,
        totalLunas: lunasRows[0].total,
        totalPending: pendingRows[0].total,
        totalExpired: expiredRows[0].total,
      },
      upcomingExpired,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Gagal mengambil data dashboard' }, { status: 500 });
  }
}