import type { Metadata } from "next";
import { AboutBlocks } from "@/components/sections/AboutBlocks";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of Dam Le Tuan Anh—from teaching himself web design after lockdown and co-founding his high school STEM club, to hackathons, community volunteering, and System Thinking.",
};

export default function AboutPage() {
  return <AboutBlocks />;
}
