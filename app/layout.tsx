import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = { title: "GrowthOS", description: "The AI-native growth workspace for Verdant Table." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
