"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const pathname = usePathname();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      pathname
    );
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background pt-[88px]">
      <Header />

      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-transparent to-opalescent/5" />
      <div className="absolute top-20 left-1/4 w-32 h-32 bg-gold/10 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 right-1/4 w-40 h-40 bg-opalescent/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-md mx-auto text-center">
          <Card className="bg-card/50 backdrop-blur-xl border-border p-8">
            <div className="mb-6">
              <h1 className="text-6xl font-bold text-gold mb-4 font-elegant">
                404
              </h1>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Page Not Found
              </h2>
              <p className="text-muted-foreground">
                The page you&apos;re looking for doesn&apos;t exist or has been
                moved.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button className="bg-gradient-to-r from-gold to-gold-muted hover:from-gold-muted hover:to-gold text-white w-full sm:w-auto">
                  <Home className="w-4 h-4 mr-2" />
                  Return Home
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => window.history.back()}
                className="border-gold/30 text-gold hover:bg-gold/10 hover:border-gold w-full sm:w-auto"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default NotFound;
