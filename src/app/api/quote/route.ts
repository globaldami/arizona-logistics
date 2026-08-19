import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body?.name || !body?.email || !body?.origin || !body?.destination) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      );
    }

    const {
      name,
      company,
      email,
      phone,
      origin,
      destination,
      cargo,
      weight,
      details,
    } = body;

    const { data, error } = await resend.emails.send({
      from: 'Arizona Logistics <onboarding@resend.dev>',
      to: ['tolarizona@gmail.com'],
      replyTo: email,
      subject: `New Quote Request from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 700px; margin: 0 auto; color: #051428;">
          
          <div style="background: #051428; padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">
              ARIZONA LOGISTICS
            </h1>

            <p style="color: #C20506; font-weight: bold; letter-spacing: 3px;">
              MOVE. CONNECT. DELIVER.
            </p>
          </div>

          <div style="padding: 30px; background: #f7f7f7;">
            
            <h2 style="color: #C20506;">
              New Quote Request
            </h2>

            <p>
              A customer has submitted a new shipment quote request
              through the Arizona Logistics website.
            </p>

            <hr />

            <h3>Customer Information</h3>

            <p>
              <strong>Name:</strong> ${name}
            </p>

            <p>
              <strong>Company:</strong> ${company || 'Not provided'}
            </p>

            <p>
              <strong>Email:</strong> ${email}
            </p>

            <p>
              <strong>Phone:</strong> ${phone || 'Not provided'}
            </p>

            <h3>Shipment Information</h3>

            <p>
              <strong>Origin:</strong> ${origin}
            </p>

            <p>
              <strong>Destination:</strong> ${destination}
            </p>

            <p>
              <strong>Cargo Type:</strong> ${cargo || 'Not provided'}
            </p>

            <p>
              <strong>Estimated Weight:</strong> ${weight || 'Not provided'}
            </p>

            <p>
              <strong>Shipment Details:</strong>
            </p>

            <div style="
              background: white;
              padding: 15px;
              border-left: 4px solid #C20506;
            ">
              ${details || 'No additional details provided.'}
            </div>

            <hr />

            <p style="font-size: 13px; color: #666;">
              This request was submitted through the Arizona Logistics
              website quote form.
            </p>

          </div>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);

      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 },
      );
    }

    return NextResponse.json({
      ok: true,
      id: data?.id,
    });
  } catch (error) {
    console.error('Quote submission error:', error);

    return NextResponse.json(
      { error: 'Something went wrong while processing the request' },
      { status: 500 },
    );
  }
}
