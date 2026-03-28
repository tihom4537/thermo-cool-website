import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thermo-Mool | Biodegradable Thermocol Alternative",
  description:
    "Thermo-Mool (Thermo-मूल) manufactures biodegradable thermocol from agricultural waste and mycelium — sustainable packaging for a plastic-free future.",
  keywords: ["biodegradable thermocol", "mycelium packaging", "sustainable packaging", "agri-waste", "eco packaging India"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
