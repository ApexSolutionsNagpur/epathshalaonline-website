import type { Metadata } from "next";
import BlogScreen from "@/screens/Blog";

export const metadata: Metadata = {
  title: "Blog | ePathshala Online CBSE School",
  description:
    "Stories, ideas, and educational insights on conceptual learning, STEM, student activities, and parenting.",
};

export default function BlogPage() {
  return <BlogScreen />;
}
