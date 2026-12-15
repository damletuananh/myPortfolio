import type { Metadata } from "next";
import { ContactBlock } from "@/features/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Dam Le Tuan Anh in Ho Chi Minh City for software engineering internships, web products, or practical AI builds.",
};

export default function ContactPage() {
  return <ContactBlock />;
}
