import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LoginPageClient } from "@/components/LoginPageClient";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Trash Tribe account.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <>
      <Header />
      <main className="flex min-h-0 flex-1 flex-col bg-background">
        <LoginPageClient />
      </main>
      <Footer />
    </>
  );
}
