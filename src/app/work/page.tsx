import type { Metadata } from "next";
import { WorkCatalogBlock } from "@/features/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Six software projects by Dam Le Tuan Anh: Ho Chi Minh City traffic forecasts, automated visual website QA, volunteer AI games for kids, youth health mentoring, 3D storage booking, and a reliable Undo/Redo canvas.",
};

export default function WorkPage() {
  return <WorkCatalogBlock />;
}
