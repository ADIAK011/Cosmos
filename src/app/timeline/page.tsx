import type { Metadata } from "next";
import { TimelineExplorer } from "@/components/timeline/TimelineExplorer";

export const metadata: Metadata = {
  title: "Cosmic Timeline",
  description:
    "Interactive 13.8-billion-year timeline of the universe from the Big Bang to modern space observatories and deep-future hypotheses.",
};

export default function TimelinePage() {
  return <TimelineExplorer />;
}
