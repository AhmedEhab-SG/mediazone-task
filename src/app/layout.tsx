import type { Metadata } from "next";
import Layout from "@/components/Layout";
import Header from "@/components/Header";
import Aside from "@/components/Aside";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediaZone Task",
  description: "MediaZone - Task",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Layout>
          <Header />
          <Aside />
          {children}
        </Layout>
      </body>
    </html>
  );
}
