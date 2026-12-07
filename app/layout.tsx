import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/store-provider";
import { Header } from "@/components/header";
export const metadata: Metadata = { title: "GreenBasket | Fresh groceries, delivered fast", description: "Shop fresh produce and everyday essentials with GreenBasket." };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body><StoreProvider><Header />{children}</StoreProvider></body></html>; }
