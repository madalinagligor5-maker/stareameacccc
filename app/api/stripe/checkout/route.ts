import { NextResponse } from "next/server";
import { getStripe, PLANURI } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const { plan } = (await request.json()) as { plan: keyof typeof PLANURI };
  const planAles = PLANURI[plan];

  if (!planAles || !planAles.priceId) {
    return NextResponse.json({ error: "Plan invalid sau neconfigurat." }, { status: 400 });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Trebuie să fii autentificat." }, { status: 401 });
  }

  const origin = request.headers.get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL ?? "";

  const session = await getStripe().checkout.sessions.create({
    mode: plan === "lifetime" ? "payment" : "subscription",
    customer_email: user.email ?? undefined,
    line_items: [{ price: planAles.priceId, quantity: 1 }],
    success_url: `${origin}/setari?checkout=succes`,
    cancel_url: `${origin}/setari?checkout=anulat`,
    metadata: { userId: user.id, plan },
  });

  return NextResponse.json({ url: session.url });
}
