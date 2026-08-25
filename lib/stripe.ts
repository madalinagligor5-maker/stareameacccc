import Stripe from "stripe";

let _stripe: Stripe | null = null;

/** Instanțiat lazy — altfel build-ul eșuează când STRIPE_SECRET_KEY lipsește. */
export function getStripe(): Stripe {
  if (!_stripe) {
    _stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "sk_test_placeholder", {
      apiVersion: "2026-07-29.dahlia",
      appInfo: { name: "Starea mea" },
    });
  }
  return _stripe;
}

export const PLANURI = {
  lunar: {
    nume: "Lunar",
    pret: "34 lei / lună",
    priceId: process.env.STRIPE_PRICE_LUNAR ?? "",
  },
  anual: {
    nume: "Anual",
    pret: "249 lei / an",
    priceId: process.env.STRIPE_PRICE_ANUAL ?? "",
  },
  lifetime: {
    nume: "Lifetime",
    pret: "449 lei o singură dată",
    priceId: process.env.STRIPE_PRICE_LIFETIME ?? "",
  },
} as const;
