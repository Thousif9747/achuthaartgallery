/**
 * Unit tests for the WhatsApp order-message builder — the heart of the
 * (no-backend) order flow. Includes the long-message trimming requirement.
 */
import { describe, expect, it } from "vitest";
import {
  buildOrderMessage,
  buildOrderUrl,
  checkoutWhatsAppUrl,
  FLOATING_WHATSAPP_MESSAGE,
  formatINR,
  formatOrderDateTime,
  generateOrderId,
  productEnquiryMessage,
  MAX_URL_LENGTH,
} from "@/lib/whatsapp";
import type { OrderMessageData } from "@/lib/whatsapp";

const customer = {
  name: "Ananya Rao",
  phone: "98450 12345",
  email: "ananya@example.com",
  address: "12, Hoysala Nagara, 3rd Cross",
  city: "Kolar",
  state: "Karnataka",
  pincode: "563101",
  landmark: "Near Lenin Club",
};

function sampleOrder(overrides: Partial<OrderMessageData> = {}): OrderMessageData {
  return {
    orderId: "ACH-20261105-4832",
    dateText: "05 Nov 2026, 1:07 PM",
    customer,
    items: [
      {
        name: "Silver Lakshmi Idol (92.5 Hallmarked)",
        size: "6 inch",
        quantity: 2,
        price: 4500,
        link: "https://example.com/product/silver-lakshmi-idol",
      },
    ],
    subtotal: 9000,
    notes: "Please gift wrap. Deliver before Diwali.",
    ...overrides,
  };
}

describe("formatINR", () => {
  it("formats rupees with Indian grouping", () => {
    expect(formatINR(4500)).toBe("₹4,500");
    expect(formatINR(123450)).toBe("₹1,23,450");
  });
  it("handles non-finite values", () => {
    expect(formatINR(NaN)).toBe("₹0");
  });
});

describe("generateOrderId", () => {
  it("matches ACH-YYYYMMDD-4digits", () => {
    const id = generateOrderId(new Date(2026, 10, 5)); // 5 Nov 2026
    expect(id).toMatch(/^ACH-20261105-\d{4}$/);
  });
});

describe("formatOrderDateTime", () => {
  it("formats '05 Nov 2026, 1:07 PM'", () => {
    const d = new Date(2026, 10, 5, 13, 7);
    expect(formatOrderDateTime(d)).toBe("05 Nov 2026, 1:07 PM");
  });
  it("handles midnight as 12 AM", () => {
    const d = new Date(2026, 10, 5, 0, 5);
    expect(formatOrderDateTime(d)).toBe("05 Nov 2026, 12:05 AM");
  });
});

describe("buildOrderMessage", () => {
  const msg = buildOrderMessage(sampleOrder());

  it("starts with the temple header", () => {
    expect(msg.startsWith("🛕 *New Order – Achyutha Art Gallery*")).toBe(true);
  });

  it("includes order id, date and customer section", () => {
    expect(msg).toContain("Order ID: ACH-20261105-4832");
    expect(msg).toContain("Date: 05 Nov 2026, 1:07 PM");
    expect(msg).toContain("👤 *Customer Details*");
    expect(msg).toContain("Name: Ananya Rao");
    expect(msg).toContain("City: Kolar | State: Karnataka | Pincode: 563101");
    expect(msg).toContain("Landmark: Near Lenin Club");
  });

  it("includes items with WhatsApp-bold formatting and prices", () => {
    expect(msg).toContain("🛍️ *Order Items*");
    expect(msg).toContain("1. Silver Lakshmi Idol (92.5 Hallmarked) (Size: 6 inch)");
    expect(msg).toContain("Qty: 2 × ₹4,500 = ₹9,000");
    expect(msg).toContain("Link: https://example.com/product/silver-lakshmi-idol");
  });

  it("includes subtotal and the delivery note", () => {
    expect(msg).toContain("💰 *Subtotal: ₹9,000*");
    expect(msg).toContain("(Delivery charges to be confirmed)");
  });

  it("includes notes and closing line", () => {
    expect(msg).toContain("📝 Notes: Please gift wrap. Deliver before Diwali.");
    expect(msg.endsWith("Please confirm availability and payment details. Thank you 🙏")).toBe(true);
  });

  it("omits email/landmark/notes when not provided", () => {
    const msg2 = buildOrderMessage(
      sampleOrder({
        customer: { ...customer, email: "   ", landmark: undefined },
        notes: "",
      }),
    );
    expect(msg2).not.toContain("Email:");
    expect(msg2).not.toContain("Landmark:");
    expect(msg2).not.toContain("📝 Notes:");
  });

  it("omits size when null and drops links with includeLinks:false", () => {
    const noLink = buildOrderMessage(sampleOrder(), { includeLinks: false });
    expect(noLink).not.toContain("Link:");
    const noSize = buildOrderMessage(
      sampleOrder({ items: [{ name: "Brass Ganesha", size: null, quantity: 1, price: 1200, link: "https://x" }] }),
    );
    expect(noSize).toContain("1. Brass Ganesha");
    expect(noSize).not.toContain("(Size:");
  });
});

describe("buildOrderUrl — URL length shrinking", () => {
  it("returns the full URL when it fits", () => {
    const { url, shortened } = buildOrderUrl(sampleOrder());
    expect(shortened).toBe(false);
    expect(url.startsWith("https://wa.me/918746876633?text=")).toBe(true);
    expect(url.length).toBeLessThanOrEqual(MAX_URL_LENGTH);
  });

  it("keeps ALL items + quantities but trims links/notes on giant carts", () => {
    // 18 long items — encodes far beyond the limit
    const giant = sampleOrder({
      items: Array.from({ length: 18 }, (_, i) => ({
        name: `Silver Lakshmi Idol — Grand Hallmarked Pooja Edition ${i + 1}`,
        size: "9 inch (heavy benched)",
        quantity: 3,
        price: 45000,
        link: `https://achyutha-art-gallery.netlify.app/product/silver-lakshmi-idol-grand-hallmarked-pooja-edition-${i + 1}`,
      })),
      subtotal: 18 * 3 * 45000,
      notes: "Extremely long delivery instructions ".repeat(4),
    });

    const fullUrl = `https://wa.me/918746876633?text=${encodeURIComponent(buildOrderMessage(giant))}`;
    expect(fullUrl.length).toBeGreaterThan(MAX_URL_LENGTH); // sanity: it really is too long

    const { url, shortened } = buildOrderUrl(giant);
    expect(shortened).toBe(true);
    expect(url.length).toBeLessThanOrEqual(MAX_URL_LENGTH);
    const text = decodeURIComponent(url);
    // every item's quantity survives (18 items × qty 3 × price 45000)
    expect(text.split("45000").length - 1).toBeGreaterThanOrEqual(18);
    // customer details survive
    expect(text).toContain("Name: Ananya Rao");
    // links & notes did not survive — that's the graceful part
    expect(text).not.toContain("https://achyutha-art-gallery.netlify.app");
    expect(text).not.toContain("Extremely long delivery instructions");
    // last line always present
    expect(text).toContain("Thank you 🙏");
  });

  it("still contains customer + subtotal after shortening", () => {
    const giant = sampleOrder({
      items: Array.from({ length: 40 }, (_, i) => ({
        name: `Item ${i + 1} — very long devotional product name for testing`,
        size: null,
        quantity: 1,
        price: 150,
        link: `https://achyutha-art-gallery.netlify.app/product/item-${i + 1}`,
      })),
      subtotal: 40 * 150,
      notes: undefined,
    });
    const { url } = buildOrderUrl(giant);
    const text = decodeURIComponent(url);
    expect(text).toContain("Name: Ananya Rao");
    expect(text).toContain("Subtotal: ₹6,000");
  });
});

describe("checkoutWhatsAppUrl", () => {
  it("maps cart items into the message with product links", () => {
    const { url, shortened } = checkoutWhatsAppUrl({
      name: "Test",
      phone: "9845012345",
      address: "a street",
      city: "Kolar",
      state: "Karnataka",
      pincode: "563101",
      items: [
        {
          key: "S01__6 inch",
          slug: "silver-lakshmi-idol",
          name: "Silver Lakshmi Idol",
          image: "/products/silver-lakshmi-idol-1.svg",
          size: "6 inch",
          price: 12900,
          quantity: 1,
          maxQuantity: 10,
        },
      ],
      siteUrl: "https://example.com",
      orderId: "ACH-20261105-0001",
      dateText: "05 Nov 2026, 1:07 PM",
    });
    expect(shortened).toBe(false);
    const text = decodeURIComponent(url);
    expect(text).toContain("Order ID: ACH-20261105-0001");
    expect(text).toContain("Link: https://example.com/product/silver-lakshmi-idol");
    expect(text).toContain("💰 *Subtotal: ₹12,900*");
  });
});

describe("productEnquiryMessage", () => {
  it("includes product name and link", () => {
    const msg = productEnquiryMessage("Brass Ganesha Idol", "https://example.com/product/brass-ganesha-idol");
    expect(msg).toContain("*Product Enquiry – Achyutha Art Gallery*");
    expect(msg).toContain("Brass Ganesha Idol");
    expect(msg).toContain("https://example.com/product/brass-ganesha-idol");
  });
});

describe("floating button message", () => {
  it("is the friendly greeting", () => {
    expect(FLOATING_WHATSAPP_MESSAGE).toBe(
      "Hello Achyutha Art Gallery, I'd like to know more about your products.",
    );
  });
});
