import type { Metadata } from "next";
import AdmissionsScreen from "@/screens/Admissions";

export const metadata: Metadata = {
  title: "Admissions | ePathshala Online CBSE School",
  description:
    "Apply for admission to ePathshala Online CBSE School for Grades 1 to 10. Explore the admission journey and submit an enquiry.",
};

export default function AdmissionsPage() {
  return <AdmissionsScreen />;
}
