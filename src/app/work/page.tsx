import type { Metadata } from "next";
import { WorkCatalogBlock } from "@/components/sections/WorkCatalogBlock";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Six real-world software projects by Dam Le Tuan Anh: traffic jam forecasting maps, automated website QA, volunteer AI games for kids, youth health mentoring, 3D self-storage booking, and a reliable Undo/Redo drawing board.",
};

export default function WorkPage() {
  return <WorkCatalogBlock />;
}
