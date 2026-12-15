import type { Metadata } from "next";
import { AboutBlocks } from "@/features/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of Dam Le Tuan Anh: from copying webpage templates after lockdown and co-founding a high school STEM club, to hackathons, mentoring, and cleaner code at FPT University HCMC.",
};

export default function AboutPage() {
  return <AboutBlocks />;
}
