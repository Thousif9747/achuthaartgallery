import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { siteConfig, telLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing orders placed with Achyutha Art Gallery, Kolar via this website and WhatsApp.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Service"
      updated="1 April 2026"
      intro="By browsing this website and placing an order on WhatsApp you agree to the simple terms below. They exist to keep expectations clear between you and our family gallery."
    >
      <section>
        <h2>1. Orders</h2>
        <p>
          All orders are placed and confirmed personally on WhatsApp. An order is final only when we
          reply confirming availability, the final amount (including delivery) and payment
          instructions. Item prices shown on the website are indicative and may change with silver
          market rates; the confirmed price on WhatsApp is what you pay.
        </p>
      </section>
      <section>
        <h2>2. Payments</h2>
        <ul>
          <li>No online payment is collected by this website.</li>
          <li>Accepted methods: UPI, bank transfer, or cash on collection at our Kolar gallery.</li>
          <li>Custom orders may require a 30–50% advance before work begins; the balance on completion (photos shared before finishing).</li>
        </ul>
      </section>
      <section>
        <h2>3. Product descriptions</h2>
        <p>
          Weights, dimensions and purity claims (92.5 silver, 22 kt gold foil) are how the pieces are
          supplied to us and we stand behind them. Handcrafted items may show small, natural
          variations from the photos — that is the character of handmade devotional art, not a defect.
        </p>
      </section>
      <section>
        <h2>4. Intellectual property</h2>
        <p>
          All photographs, paintings and text on this site belong to {siteConfig.name} and may not
          be reused commercially without written permission.
        </p>
      </section>
      <section>
        <h2>5. Governing law</h2>
        <p>
          These terms are governed by the laws of India; disputes are subject to the jurisdiction of
          courts at Kolar, Karnataka.
        </p>
      </section>
      <section>
        <h2>6. Contact</h2>
        <p>
          {siteConfig.name}, {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
          {siteConfig.address.city} – {siteConfig.address.postcode}. Phone {siteConfig.phone.number}{" "}
          (<a href={telLink}>tap to call</a>), email {siteConfig.email}.
        </p>
      </section>
    </PolicyPage>
  );
}
