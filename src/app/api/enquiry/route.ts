import { NextRequest, NextResponse } from 'next/server';
import { createEnquiryOrder } from '../../../../lib/woocommerce';

export async function POST(req: NextRequest) {
  try {
    const { name, phone, productId, productName } = await req.json() as {
      name: string;
      phone: string;
      productId?: number;
      productName?: string;
    };

    if (!name?.trim() || !phone?.trim()) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
    }

    const order = await createEnquiryOrder({
      name: name.trim(),
      phone: phone.trim(),
      productId,
      productName,
    });

    return NextResponse.json({ success: true, orderId: order.id });
  } catch (err) {
    console.error('[enquiry]', err);
    return NextResponse.json(
      { error: 'Failed to submit enquiry. Please try WhatsApp instead.' },
      { status: 500 }
    );
  }
}
