// components/CartDrawer.tsx
"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCart } from "./CartProvider";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  X,
} from "lucide-react";
import { toast } from "sonner";

export function CartDrawer() {
  const [open, setOpen] = useState(false);
  const {
    items,
    removeFromCart,
    updateQuantity,
    totalPrice,
    itemCount,
    clearCart,
  } = useCart();

  const handleProceedToCheckout = () => {
    if (items.length === 0) return;
    setOpen(false);
    toast.success("Redirecting to secure checkout...");
    // Phase 2: This will call Laravel API → Stripe Checkout Session
    // window.location.href = "/checkout"; // placeholder for now
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* Floating Cart Trigger */}
      <SheetTrigger asChild>
        <Button
          size="icon"
          variant="outline"
          className="fixed bottom-8 right-8 z-50 h-14 w-14 rounded-2xl shadow-2xl border-2 hover:scale-110 transition-transform"
        >
          <ShoppingCart className="h-6 w-6" />
          {itemCount() > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-xl">
              {itemCount()}
            </Badge>
          )}
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-full max-w-md sm:max-w-lg flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-3 text-2xl">
            Your Cart
            <ShoppingCart className="h-6 w-6" />
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <ShoppingCart className="h-16 w-16 text-muted-foreground mb-6" />
            <p className="text-xl font-medium">Cart is empty</p>
            <p className="text-muted-foreground mt-2">Add some services to get started</p>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <ScrollArea className="flex-1 pr-4 -mr-4">
              <div className="space-y-6 py-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.tier} • ${item.price}/{item.period}
                          </p>
                        </div>
                        <div className="text-right font-semibold">
                          ${item.price * item.quantity}
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 mt-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="font-mono w-8 text-center">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 ml-auto text-red-500 hover:text-red-600"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <Separator />

            {/* Total */}
            <div className="py-6">
              <div className="flex justify-between text-lg">
                <span className="font-medium">Total</span>
                <span className="font-semibold">${totalPrice()}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Excluding taxes • Billed monthly</p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                onClick={handleProceedToCheckout}
                size="lg"
                className="w-full py-7 text-lg font-semibold"
              >
                Proceed to Checkout
              </Button>

              <Button
                variant="outline"
                onClick={() => {
                  clearCart();
                  setOpen(false);
                }}
                className="w-full"
              >
                Clear Cart
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}