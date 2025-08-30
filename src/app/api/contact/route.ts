import { NextResponse, NextRequest } from 'next/server';
import pool from '@/lib/db';
import { Pool } from 'pg';

export async function POST(request: NextRequest) {
  let client: null | Pool = null;
  try {
    // Mendestrukturisasi data yang dikirim dari form
    const {
      name,
      email,
      message,
    }: { name: string; email: string; message: string } = await request.json();

    // Membuat timestamp dalam format ISO string
    const createdAt = new Date().toISOString();

    // Validasi data
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Mengambil koneksi dari pool
    client = await pool.connect();

    // Menjalankan query untuk memasukkan data ke tabel contact_messages
    await client.query(
      'INSERT INTO contact_messages (name, email, message, created_at) VALUES ($1, $2, $3, $4)',
      [name, email, message, createdAt]
    );

    return NextResponse.json(
      { message: 'Pesan berhasil terkirim' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error handling contact form submission:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  } finally {
    if (client) {
      client.release();
    }
  }
}
