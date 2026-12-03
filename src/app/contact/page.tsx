import type { Metadata } from "next";
import { ContactBlock } from "@/components/sections/ContactBlock";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Dam Le Tuan Anh in Ho Chi Minh City for software engineering internships, dependable web products, or practical AI collaborations.",
};

export default function ContactPage() {
  return <ContactBlock />;
}
