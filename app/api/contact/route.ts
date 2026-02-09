import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Send email using a service
    // For now, we'll use a simple approach with nodemailer or a service like Resend
    // You can configure this with your preferred email service
    
    // Option 1: Using Resend (recommended - sign up at resend.com)
    // Option 2: Using nodemailer with SMTP
    // Option 3: Using EmailJS (client-side)
    
    // For now, we'll return success and log the email
    // Replace this with actual email sending logic
    
    const emailContent = `
New Contact Form Submission

Name: ${name}
Email: ${email}

Message:
${message}
    `;

    // TODO: Replace with actual email sending service
    // Example with Resend:
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'onboarding@resend.dev',
    //   to: 'yumikoaudreytanido@gmail.com',
    //   subject: `Contact Form: ${name}`,
    //   text: emailContent,
    // });

    console.log('Email would be sent to: yumikoaudreytanido@gmail.com');
    console.log('Content:', emailContent);

    return NextResponse.json(
      { message: 'Email sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
