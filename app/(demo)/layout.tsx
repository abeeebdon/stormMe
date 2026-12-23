import { DemoShell } from "@/features/layout/demo-shell";
import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "stormMe",
  description: "Lets Chat and Brainstorm Ideas",
};

export default async function DemoLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <DemoShell>{children}</DemoShell>;
}
