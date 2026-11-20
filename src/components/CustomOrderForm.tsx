"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import WhatsAppIcon from "./WhatsAppIcon";
import { whatsappLink } from "@/config/site";

const customOrderSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z.string().trim().min(10, "Enter your phone number so we can update you"),
  itemType: z.string().trim().min(1, "Tell us what you'd like made"),
  description: z.string().trim().min(10, "Describe the piece in a little detail (at least 10 characters)"),
  budget: z.string().trim().optional(),
  deadline: z.string().trim().optional(),
});

type CustomOrderValues = z.infer<typeof customOrderSchema>;

const ITEM_TYPES = [
  "Silver idol (custom)",
  "Thanjavur painting (custom deity/size)",
  "Kerala mural painting (custom)",
  "Brass item / lamp",
  "German silver gift set (bulk)",
  "Lighting photo frame (my own photo)",
  "Something else",
];

/** Enquiry-like custom order form → sends a formatted message to WhatsApp. */
export default function CustomOrderForm() {
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CustomOrderValues>({
    resolver: zodResolver(customOrderSchema),
    defaultValues: { itemType: ITEM_TYPES[0] },
  });

  function onSubmit(values: CustomOrderValues) {
    const lines = [
      "🛕 *Custom Order Enquiry – Achyutha Art Gallery*",
      "",
      "👤 *About me*",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      "",
      "🎨 *What I want made*",
      `Item type: ${values.itemType}`,
      `Description: ${values.description}`,
      values.budget?.trim() ? `Budget: ₹${values.budget.trim()}` : "",
      values.deadline?.trim() ? `Needed by: ${values.deadline.trim()}` : "",
      "",
      "Please advise if this is possible, the price and how long it will take. Thank you 🙏",
    ].filter(Boolean);

    setDone(true);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="card p-6 shadow-card sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="co-name" className="label">Your Name *</label>
            <input id="co-name" className="input" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
            {errors.name && <p role="alert" className="mt-1 text-xs text-red-700">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="co-phone" className="label">Phone *</label>
            <input id="co-phone" type="tel" inputMode="tel" className="input" autoComplete="tel" aria-invalid={!!errors.phone} {...register("phone")} />
            {errors.phone && <p role="alert" className="mt-1 text-xs text-red-700">{errors.phone.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="co-type" className="label">What would you like? *</label>
            <select id="co-type" className="input" aria-invalid={!!errors.itemType} {...register("itemType")}>
              {ITEM_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
            {errors.itemType && <p role="alert" className="mt-1 text-xs text-red-700">{errors.itemType.message}</p>}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="co-desc" className="label">Describe your idea *</label>
            <textarea
              id="co-desc"
              rows={4}
              className="input"
              placeholder="e.g. A 9-inch silver Lakshmi idol with my family name engraved on the base, antique polish…"
              aria-invalid={!!errors.description}
              {...register("description")}
            />
            {errors.description && <p role="alert" className="mt-1 text-xs text-red-700">{errors.description.message}</p>}
          </div>
          <div>
            <label htmlFor="co-budget" className="label">Budget (₹, optional)</label>
            <input id="co-budget" inputMode="numeric" className="input" placeholder="e.g. 15,000" {...register("budget")} />
          </div>
          <div>
            <label htmlFor="co-deadline" className="label">Needed by (optional)</label>
            <input id="co-deadline" className="input" placeholder="e.g. before 15 Nov 2026" {...register("deadline")} />
          </div>
        </div>

        <button type="submit" disabled={isSubmitting} className="btn-green mt-6 w-full !py-4 text-base">
          <WhatsAppIcon className="h-6 w-6" /> Send Enquiry on WhatsApp
        </button>
      </form>

      {done && (
        <p className="mt-4 rounded-xl bg-green-50 px-4 py-3 text-center text-sm text-green-800">
          WhatsApp is open with your enquiry ready — please press <strong>Send</strong> there. We&rsquo;ll
          reply from the gallery shortly. 🙏
        </p>
      )}
    </>
  );
}
