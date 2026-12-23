import { LandingPage } from "@/features/home/components/landing-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "stormMe | Say hi to your next big idea",
  description:
    "stormMe is a collaborative brainstorming workspace. Organize sessions, track every idea, and catch up on anything you missed with instant recaps.",
};

export default function Home() {
  return <LandingPage />;
}
