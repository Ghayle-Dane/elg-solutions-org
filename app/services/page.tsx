// app/services/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { ServiceCard } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";

const servicesData = [
  {
    slug: "web-development",
    name: "Web Development",
    category: "Development",
    startingPrice: 1299,
    description: "Custom websites, SaaS platforms, e-commerce & internal tools.",
    image: "https://picsum.photos/id/201/400/300",
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    category: "Marketing",
    startingPrice: 899,
    description: "SEO, Google Ads, social media management & content strategy.",
    image: "https://picsum.photos/id/29/400/300",
  },
  {
    slug: "virtual-assistance",
    name: "Virtual Assistance",
    category: "Support",
    startingPrice: 699,
    description: "Admin support, customer service, project management & more.",
    image: "https://picsum.photos/id/180/400/300",
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    category: "Creative",
    startingPrice: 799,
    description: "Branding, UI/UX design, illustrations & marketing assets.",
    image: "https://picsum.photos/id/133/400/300",
  },
];

export default function ServicesPage() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = servicesData.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
        <div>
          <h1 className="text-5xl font-bold tracking-tight">Our Services</h1>
          <p className="text-xl text-muted-foreground mt-2">
            Choose from proven outsourcing packages — delivered by our Philippines team
          </p>
        </div>

        {/* Search */}
        <div className="relative mt-6 md:mt-0 w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search services..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-11 h-12 text-base"
          />
        </div>
      </div>

      {/* Category filters (optional) */}
      <div className="flex gap-3 mb-10 flex-wrap">
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">All</Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">Development</Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">Marketing</Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">Support</Badge>
        <Badge variant="outline" className="cursor-pointer hover:bg-blue-50">Creative</Badge>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-20">
          <p className="text-2xl text-muted-foreground">No services found</p>
        </div>
      )}
    </div>
  );
}