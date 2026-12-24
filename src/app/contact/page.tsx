import type { Metadata } from "next";
import ContactScreen from "@/screens/Contact";

export const metadata: Metadata = {
  title: "Contact Us | ePathshala Online CBSE School",
  description:
    "Get in touch with ePathshala Online CBSE School for admissions, academic enquiries, and student support.",
};

export default function ContactPage() {
  return <ContactScreen />;
}
