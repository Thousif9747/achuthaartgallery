import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { siteConfig, telLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Returns & Refunds",
  description: "Return, exchange and refund rules for devotional items bought from Achyutha Art Gallery, Kolar.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <PolicyPage
      title="Returns & Refunds"
      updated="1 April 2026"
      intro="Because idols and paintings are venerated once received, our return policy is carefully limited — but we always make things right when an error is ours."
    >
      <section>
        <h2>1. Damaged in transit</h2>
        <p>
          If an item arrives broken or damaged, message us on WhatsApp within{" "}
          <strong>48 hours</strong> with photos and your unboxing video. We will replace the piece
          free of cost or issue a <strong>full refund including delivery</strong>.
        </p>
      </section>
      <section>
        <h2>2. Wrong or missing item</h2>
        <p>
          Received something other than what was confirmed on WhatsApp? We ship the correct item at
          our cost immediately, or refund in full — your choice.
        </p>
      </section>
      <section>
        <h2>3. Changed your mind</h2>
        <ul>
          <li>Unopened, unused items in original packaging may be returned within <strong>7 days</strong> of delivery; return courier cost is yours.</li>
          <li>Custom / made-to-order pieces ( personalised engravings, commissioned paintings) cannot be returned unless damaged.</li>
          <li>For hygiene and sanctity reasons, opened pooja kits, kumkum, oils and worn/japam items cannot be returned.</li>
        </ul>
      </section>
      <section>
        <h2>4. How refunds are paid</h2>
        <p>
          Refunds go back to the UPI account or bank account you used, within{" "}
          <strong>5–7 working days</strong> of the returned item reaching us. Any UPI transaction
          charges on gift orders are non-refundable.
        </p>
      </section>
      <section>
        <h2>5. How to start a return</h2>
        <p>
          WhatsApp us at <strong>+91 87468 76633</strong> (or call{" "}
          {siteConfig.phone.number} — tap <a href={telLink}>here</a>) with your Order ID and
          photos. Please do not ship anything back before we confirm the address and process.
        </p>
      </section>
    </PolicyPage>
  );
}
