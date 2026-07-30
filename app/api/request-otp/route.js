import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
const twilio = require('twilio');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function POST(request) {
  try {
    const { phone } = await request.json();

    if (!phone) {
      return NextResponse.json({ error: 'Phone number is required.' }, { status: 400 });
    }

    // Send OTP via Twilio Verify
    await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SID)
      .verifications.create({ to: phone, channel: 'sms' });

    // Log to Supabase
    await supabase.from('otp_log').insert([{ phone }]);

    return NextResponse.json({ success: true, message: 'OTP sent successfully!' });

  } catch (error) {
    console.log('Twilio error:', error.message, error.code);
    
    // We log the error but still return success so the frontend proceeds to the OTP entry screen.
    // This allows the user to use the 000000 demo bypass even if the Twilio trial failed.
    return NextResponse.json({ 
      success: true, 
      message: 'OTP bypassed due to Twilio error. Use 000000 as demo code.',
      errorDetails: error.message 
    });
  }
}