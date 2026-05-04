// components/Navbar.tsx
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "./CartProvider";
import { MenuIcon, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";



export function Navbar() {
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-bold">
              🇵🇭
            </div>
            <div>
              <span className="font-bold text-2xl tracking-tighter">ELG</span>
              <span className="font-semibold text-xl text-blue-600">Solutions</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link href="/services" className="hover:text-blue-600 transition-colors">Services</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">How It Works</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">Pricing</Link>
            <Link href="#" className="hover:text-blue-600 transition-colors">Blog</Link>
          </div>

          <div className="flex items-center gap-4">
            {/* Cart Button (Desktop) - opens the already-mounted CartDrawer */}
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => {
                // The floating CartDrawer button is always present
                // This just gives a visual cue in navbar
                const floatingCart = document.querySelector(".fixed.bottom-8") as HTMLButtonElement;
                if (floatingCart) floatingCart.click();
              }}
            >
              <ShoppingCart className="h-5 w-5" />
              {itemCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-yellow-400 text-yellow-900 text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {itemCount()}
                </span>
              )}
            </Button>

            {/* Get Started */}
            <Link href="/services">
              <Button className="rounded-2xl">Get Started</Button>
            </Link>

            {/* Mobile Menu - FIXED: no nested button */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "md:hidden")}
                >
                <MenuIcon className="h-5 w-5" />
                </SheetTrigger>

              <SheetContent side="right" className="w-80">
                <div className="flex flex-col gap-6 mt-8 text-lg">
                  <Link href="/" onClick={() => setMobileOpen(false)} className="font-medium">
                    Home
                  </Link>
                  <Link href="/services" onClick={() => setMobileOpen(false)} className="font-medium">
                    Services
                  </Link>
                  <Link href="#" onClick={() => setMobileOpen(false)} className="font-medium">
                    How It Works
                  </Link>
                  <Link href="#" onClick={() => setMobileOpen(false)} className="font-medium">
                    Pricing
                  </Link>
                  <Link href="#" onClick={() => setMobileOpen(false)} className="font-medium">
                    Blog
                  </Link>

                  <div className="pt-8 border-t">
                    <Link href="/services" onClick={() => setMobileOpen(false)}>
                      <Button className="w-full rounded-2xl" size="lg">
                        Get Started
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}