import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim() : '';
    const message = typeof body?.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;
    if (apiBaseUrl) {
      try {
        const apiRes = await fetch(`${apiBaseUrl}/contact`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (apiRes.ok) {
          const data = await apiRes.json();
          return NextResponse.json(data);
        }
      } catch {
        // Fallback to FormSubmit if NestJS API is unreachable
      }
    }

    const targetEmail = process.env.CONTACT_EMAIL || 'irfanazhat@gmail.com';
    const formSubmitRes = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `New Portfolio Contact Message from ${name}`,
        _captcha: 'false',
      }),
    });

    if (formSubmitRes.ok) {
      return NextResponse.json({
        success: true,
        message: 'Your message has been sent directly to irfanazhat@gmail.com!',
      });
    }

    const errData = await formSubmitRes.json().catch(() => ({}));
    return NextResponse.json(
      { success: false, message: errData.message || 'Failed to send message.' },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'An error occurred while sending your message.' },
      { status: 500 }
    );
  }
}
