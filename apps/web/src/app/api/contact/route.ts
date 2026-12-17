import { NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Nama, email, dan pesan wajib diisi.' },
        { status: 400 },
      );
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ success: false, message: 'Format email tidak valid.' }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json({ success: false, message: 'Pesan minimal 10 karakter.' }, { status: 400 });
    }

    // 1. Jalur utama: API NestJS (nodemailer + simpan ke database).
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
    try {
      const apiRes = await fetch(`${apiBaseUrl}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
        signal: AbortSignal.timeout(15000),
      });
      const data = await apiRes.json().catch(() => null);
      // Hanya dianggap berhasil kalau API benar-benar melapor success.
      if (apiRes.ok && data?.success === true) {
        return NextResponse.json({ success: true, message: data.message });
      }
      // 400 = validasi gagal, tidak perlu dicoba lewat jalur lain.
      if (apiRes.status === 400) {
        return NextResponse.json(
          { success: false, message: 'Data tidak valid. Periksa lagi isi form.' },
          { status: 400 },
        );
      }
    } catch {
      // API mati/tidak terjangkau: lanjut ke jalur cadangan.
    }

    // 2. Jalur cadangan: FormSubmit (perlu aktivasi sekali lewat email, lihat README).
    const targetEmail = process.env.CONTACT_EMAIL || 'irfanazhat@gmail.com';
    let fsOk = false;
    try {
      const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: `New Portfolio Contact Message from ${name}`,
          _captcha: 'false',
        }),
        signal: AbortSignal.timeout(15000),
      });
      const fsData = await formSubmitRes.json().catch(() => ({}));
      // FormSubmit membalas success sebagai string "true"/"false".
      fsOk = formSubmitRes.ok && (fsData?.success === true || fsData?.success === 'true');
    } catch {
      fsOk = false;
    }

    if (fsOk) {
      return NextResponse.json({ success: true, message: 'Pesan terkirim! Terima kasih.' });
    }

    return NextResponse.json(
      { success: false, message: 'Pesan belum bisa dikirim saat ini. Silakan coba lagi nanti atau kirim langsung lewat email.' },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan saat mengirim pesan.' },
      { status: 500 },
    );
  }
}
