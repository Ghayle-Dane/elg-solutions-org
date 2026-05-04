// app/services/[slug]/page.tsx
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PricingTable } from "@/components/PricingTable";
import { useCart } from "@/components/CartProvider";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const serviceCatalog = {
  "web-development": {
    slug: "web-development",
    name: "Web Development",
    category: "Development",
    startingPrice: 1299,
    heroImage: "https://picsum.photos/id/201/1200/600",
    longDescription: "Build fast, secure, and scalable web applications with our dedicated offshore team. We specialize in Next.js, Laravel, React, and modern full-stack solutions.",
    description: "Custom websites, SaaS platforms, e-commerce stores, and internal tools — delivered in weeks, not months.",
    tiers: [
      {
        name: "Basic",
        price: 1299,
        period: "mo",
        popular: false,
        description: "Perfect for landing pages & small sites",
        features: [
          "5-page responsive website",
          "Basic CMS (Contentful or Sanity)",
          "SEO optimization",
          "Contact form + Google Analytics",
          "1 round of revisions",
        ],
      },
      {
        name: "Pro",
        price: 2499,
        period: "mo",
        popular: true,
        description: "Most popular for growing businesses",
        features: [
          "Full-stack web application",
          "Database + user authentication",
          "Payment integration (Stripe)",
          "Admin dashboard",
          "3 rounds of revisions",
          "Performance & security audit",
        ],
      },
      {
        name: "Enterprise",
        price: 4999,
        period: "mo",
        popular: false,
        description: "For high-scale & complex projects",
        features: [
          "Everything in Pro",
          "Custom API development",
          "Unlimited revisions",
          "Dedicated project manager",
          "Ongoing maintenance & support",
          "Priority 24/7 support",
        ],
      },
    ],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    name: "Digital Marketing",
    category: "Marketing",
    startingPrice: 899,
    heroImage: "https://picsum.photos/id/29/1200/600",
    longDescription: "Grow your brand with data-driven digital marketing. SEO, paid ads, social media, and content that converts.",
    description: "Complete digital marketing management by expert strategists and creatives.",
    tiers: [
      { name: "Starter", price: 899, period: "mo", features: ["SEO Audit", "Google Ads", "Social Media Setup"] },
      { name: "Growth", price: 1799, period: "mo", popular: true, features: ["Full SEO + Content", "Facebook/Instagram Ads", "Monthly Reports"] },
      { name: "Scale", price: 2999, period: "mo", features: ["Everything + YouTube", "Email Marketing", "Dedicated Strategist"] },
    ],
  },
  // Add more services here later (virtual-assistance, graphic-design, etc.)
};

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const service = serviceCatalog[slug as keyof typeof serviceCatalog];

  const { addToCart } = useCart();

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service not found</h1>
          <Link href="/services">
            <Button>← Back to Services</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `url(${service.heroImage})` }}>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70" />
        <div className="absolute top-8 left-8">
          <Link href="/services">
            <Button variant="outline" className="bg-white/90 hover:bg-white">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services
            </Button>
          </Link>
        </div>
        <div className="absolute bottom-12 left-12 text-white">
          <Badge className="mb-3">{service.category}</Badge>
          <h1 className="text-6xl font-bold tracking-tight">{service.name}</h1>
          <p className="text-2xl mt-3 max-w-md">{service.description}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Long Description */}
        <div className="prose prose-lg max-w-3xl mx-auto mb-20">
          <p className="text-xl leading-relaxed text-muted-foreground">
            {service.longDescription}
          </p>
        </div>

        {/* Pricing Tiers */}
        <div className="mb-12">
          <h2 className="text-4xl font-semibold text-center mb-4">Choose Your Plan</h2>
          <p className="text-center text-muted-foreground mb-10">
            Monthly subscription • Cancel anytime • 30-day money-back guarantee
          </p>

          <PricingTable
            tiers={service.tiers}
            serviceName={service.name}
            serviceSlug={service.slug}
          />
        </div>

        {/* What's Included */}
        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <div>
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              <CheckCircle className="h-6 w-6 text-green-500" />
              What you get
            </h3>
            <ul className="space-y-4 text-lg">
              <li className="flex gap-3">
                <CheckCircle className="h-6 w-6 text-green-500 mt-0.5" />
                Dedicated team of 3–8 specialists
              </li>
              <li className="flex gap-3">
                <CheckCircle className="h-6 w-6 text-green-500 mt-0.5" />
                Daily standups & weekly reports
              </li>
              <li className="flex gap-3">
                <CheckCircle className="h-6 w-6 text-green-500 mt-0.5" />
                Unlimited communication via Slack
              </li>
              <li className="flex gap-3">
                <CheckCircle className="h-6 w-6 text-green-500 mt-0.5" />
                Access to our project management tools
              </li>
            </ul>
          </div>

          <div className="bg-muted/50 p-8 rounded-3xl">
            <h4 className="font-semibold mb-4">Ready to get started?</h4>
            <p className="text-muted-foreground mb-8">
              After checkout you will be guided through a quick onboarding wizard where you can upload your brief, assets, and meet your team.
            </p>
            <Button
              size="lg"
              className="w-full"
              onClick={() => toast.info("Proceed from cart to continue")}
            >
              Continue to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}