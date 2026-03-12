import PracticeClient from "@/components/PracticeClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mock Interview — InterviewIQ",
};

export default function PracticePage() {
  return <PracticeClient />;
}
