import type { Metadata } from "next";
import AcademicsScreen from "@/screens/Academics";

export const metadata: Metadata = {
  title: "Academics | ePathshala Online CBSE School",
  description:
    "Explore ePathshala's NEP 2020-aligned academic structure for Grades 1 to 10, teaching methodology, assessments, and holistic programs.",
};

export default function AcademicsPage() {
  return <AcademicsScreen />;
}
