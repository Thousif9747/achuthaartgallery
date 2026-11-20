import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Achyutha Art Gallery handles your personal data — phone numbers, addresses and order details.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      updated="1 April 2026"
      intro="This site is fully static — there is no database holding your information. We ask for only the minimum details needed to deliver your devotion, and we do not run any advertising trackers."
    >
      <section>
        <h2>1. What we collect</h2>
        <ul>
          <li>Your cart is saved in your own browser (localStorage) — it never leaves your device until you send the order.</li>
          <li>Details you send on WhatsApp (name, phone, address, order contents) are used solely to process and deliver your order.</li>
          <li>If Google Analytics is enabled, only anonymous usage statistics (pages viewed, device type) are collected.</li>
        </ul>
      </section>
      <section>
        <h2>2. What we do NOT do</h2>
        <ul>
          <li>We never sell, rent or share your details with marketers or third parties.</li>
          <li>We do not store payment information — payments happen directly between you and us over WhatsApp / UPI / bank transfer when you confirm the order.</li>
          <li>We do not add you to bulk promotional lists without your consent.</li>
        </ul>
      </section>
      <section>
        <h2>3. Cookies</h2>
        <p>
          The site sets no tracking cookies. Only your cart is kept locally in your browser so it
          survives a refresh; you can empty it anytime with the &quot;Clear cart&quot; button or by clearing
          site data in your browser.
        </p>
      </section>
      <section>
        <h2>4. Your rights</h2>
        <p>
          Want your details deleted from our WhatsApp records? Message us and we will remove them.
          You can also request a copy of the details we hold about your order at any time.
        </p>
      </section>
      <section>
        <h2>5. Contact</h2>
        <p>
          {siteConfig.name}, {siteConfig.address.line1}, {siteConfig.address.line2},{" "}
          {siteConfig.address.city} – {siteConfig.address.postcode}. Phone {siteConfig.phone.number},
          email {siteConfig.email}.
        </p>
      </section>
    </PolicyPage>
  );
}
