import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Send directly to FormSubmit to deliver to irfanazhat@gmail.com
    const formSubmitRes = await fetch('https://formsubmit.co/ajax/irfanazhat@gmail.com', {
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
