import type { Metadata } from "next";
import Link from "next/link";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review your items and place your order on WhatsApp.",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="container-site py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-brown-light">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-maroon hover:underline">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-maroon">Cart</li>
        </ol>
      </nav>
      <h1 className="font-display mb-8 text-3xl font-bold text-maroon sm:text-4xl">Your Pooja Cart</h1>
      <CartView />
    </div>
  );
}
