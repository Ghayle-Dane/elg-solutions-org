// components/PricingTable.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { toast } from "sonner";

interface PricingTier {
  name: string;
  price: number;
  period: string;
  popular?: boolean;
  features: string[];
  description?: string;
}

interface PricingTableProps {
  tiers: PricingTier[];
  serviceName: string;
  serviceSlug: string;
  onSelect?: (tier: PricingTier) => void;
}

export function PricingTable({
  tiers,
  serviceName,
  serviceSlug,
  onSelect,
}: PricingTableProps) {
  const { addToCart } = useCart();

  const handleSelectTier = (tier: PricingTier) => {
    const cartItem = {
      id: `${serviceSlug}-${tier.name.toLowerCase()}`,
      name: serviceName,
      slug: serviceSlug,
      tier: tier.name,
      price: tier.price,
      period: tier.period,
    };

    addToCart(cartItem);
    toast.success(`${tier.name} tier of ${serviceName} added to cart!`);

    if (onSelect) onSelect(tier);
  };

  return (
    <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {tiers.map((tier, index) => (
        <Card
          key={tier.name}
          className={`relative transition-all hover:shadow-xl ${
            tier.popular
              ? "border-2 border-yellow-400 scale-105 shadow-2xl"
              : "border border-border"
          }`}
        >
          {tier.popular && (
            <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 px-4 py-1 text-sm font-semibold">
              MOST POPULAR
            </Badge>
          )}

          <CardHeader className="text-center pb-2">
            <CardTitle className="text-2xl font-semibold">{tier.name}</CardTitle>
            {tier.description && (
              <p className="text-sm text-muted-foreground mt-1">
                {tier.description}
              </p>
            )}
            <div className="mt-6 flex items-baseline justify-center gap-x-2">
              <span className="text-5xl font-bold tracking-tighter">
                ${tier.price}
              </span>
              <span className="text-muted-foreground text-xl">/{tier.period}</span>
            </div>
          </CardHeader>

          <CardContent className="pt-0">
            <ul className="space-y-4 mb-10">
              {tier.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={() => handleSelectTier(tier)}
              className="w-full py-6 text-lg font-semibold"
              variant={tier.popular ? "default" : "outline"}
              size="lg"
            >
              Select {tier.name}
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}