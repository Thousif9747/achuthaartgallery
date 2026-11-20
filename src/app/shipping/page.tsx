import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { siteConfig, telLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: "Shipping, packing and delivery information for orders from Achyutha Art Gallery, Kolar.",
  alternates: { canonical: "/shipping" },
};

export default function ShippingPolicyPage() {
  return (
    <PolicyPage
      title="Shipping Policy"
      updated="1 April 2026"
      intro="Every order is personally confirmed on WhatsApp before it is packed — including the final delivery charge. This page explains how items reach you."
    >
      <section>
        <h2>1. Dispatch time</h2>
        <p>
          In-stock items are dispatched within <strong>2–4 working days</strong> of order
          confirmation. Made-to-order pieces (custom silver, Thanjavur and Kerala mural work) take{" "}
          <strong>3–6 weeks</strong>; the exact date is confirmed in writing on WhatsApp before you
          pay.
        </p>
      </section>
      <section>
        <h2>2. Delivery charges</h2>
        <ul>
          <li>Delivery is typically free within Kolar city on orders above ₹2,000.</li>
          <li>Elsewhere in India, charges depend on weight and your pincode and are confirmed on WhatsApp before payment — usually ₹100–₹400.</li>
          <li>Heavy statues, framed paintings and lamp stands are packed in double-wall boxes with foam/thermocol and shipped by insured courier (DTDC, Delhivery, or TCI as appropriate).</li>
        </ul>
      </section>
      <section>
        <h2>3. Delivery time</h2>
        <p>
          Most orders reach Indian addresses in <strong>3–7 working days</strong> after dispatch.
          Remote pincodes may take up to 10 days. A tracking number is shared on WhatsApp.
        </p>
      </section>
      <section>
        <h2>4. Damaged or lost parcels</h2>
        <p>
          Please record a short video while unboxing valuable idols and paintings. If an item arrives
          damaged, message us on WhatsApp within 48 hours with photos and the unboxing video — we
          will replace the piece or refund your money (see also our Returns & Refunds page).
        </p>
      </section>
      <section>
        <h2>5. Pickup from the gallery</h2>
        <p>
          You are always welcome to collect your order at{" "}
          {siteConfig.address.line1}, {siteConfig.address.line2}, {siteConfig.address.city} –{" "}
          {siteConfig.address.postcode}. Call {siteConfig.phone.number} to keep an item aside.
        </p>
      </section>
      <section>
        <h2>6. Questions</h2>
        <p>
          Anything unclear? Call us at {siteConfig.phone.number} (tap{" "}
          <a href={telLink}>here to call</a>) or message us on WhatsApp.
        </p>
      </section>
    </PolicyPage>
  );
}
