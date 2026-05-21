const BASE_URL = (process.env.WC_BASE_URL ?? 'https://cms.jivitapharma.co.in/wp-json/wc/v3').replace(/\/$/, '');
const CK = process.env.WC_CONSUMER_KEY ?? '';
const CS = process.env.WC_CONSUMER_SECRET ?? '';

function authHeader(): HeadersInit {
  const creds = Buffer.from(`${CK}:${CS}`).toString('base64');
  return { Authorization: `Basic ${creds}` };
}

export interface WCImage {
  id: number;
  src: string;
  alt: string;
}

export interface WCCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
  description: string;
  image: WCImage | null;
}

export interface WCProduct {
  id: number;
  name: string;
  slug: string;
  description: string;
  short_description: string;
  sku: string;
  status: string;
  categories: Array<{ id: number; name: string; slug: string }>;
  images: WCImage[];
  price: string;
  regular_price: string;
  sale_price: string;
  stock_status: 'instock' | 'outofstock' | 'onbackorder';
}

export async function getCategories(): Promise<WCCategory[]> {
  if (!CK || !CS) return [];
  try {
    const res = await fetch(
      `${BASE_URL}/products/categories?per_page=100&hide_empty=true`,
      { headers: authHeader(), next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function getProducts(opts?: {
  category?: number | string;
  per_page?: number;
  featured?: boolean;
}): Promise<WCProduct[]> {
  if (!CK || !CS) return [];
  try {
    const qs = new URLSearchParams({ per_page: String(opts?.per_page ?? 100) });
    if (opts?.category) qs.set('category', String(opts.category));
    if (opts?.featured) qs.set('featured', 'true');
    const res = await fetch(
      `${BASE_URL}/products?${qs}`,
      { headers: authHeader(), next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export async function getProduct(id: number): Promise<WCProduct | null> {
  if (!CK || !CS) return null;
  try {
    const res = await fetch(
      `${BASE_URL}/products/${id}`,
      { headers: authHeader(), next: { revalidate: 300 } }
    );
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function createEnquiryOrder(data: {
  name: string;
  phone: string;
  productId?: number;
  productName?: string;
}): Promise<{ id: number }> {
  const body: Record<string, unknown> = {
    status: 'pending',
    billing: { first_name: data.name, phone: data.phone, country: 'IN' },
    customer_note: `Website Enquiry — ${data.productName ?? 'General'}`,
  };
  if (data.productId) {
    body.line_items = [{ product_id: data.productId, quantity: 1 }];
  }
  const res = await fetch(`${BASE_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader() },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
