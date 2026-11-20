import type { Metadata } from "next";
import Link from "next/link";
import CheckoutForm from "@/components/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout — Place Your Order on WhatsApp",
  description:
    "Fill in your delivery details and send your order to Achyutha Art Gallery on WhatsApp. Pay after confirmation.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-site py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-brown-light">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-maroon hover:underline">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/cart" className="hover:text-maroon hover:underline">Cart</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-maroon">Checkout</li>
        </ol>
      </nav>
      <h1 className="font-display mb-8 text-3xl font-bold text-maroon sm:text-4xl">Checkout</h1>
      <CheckoutForm />
    </div>
  );
}
