// components/ServiceCard.tsx
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface Service {
  slug: string;
  name: string;
  category: string;
  startingPrice: number;
  description: string;
  image: string;
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all group">
      <Image
        src={service.image}
        alt={service.name}
        width={400}
        height={240}
        className="w-full h-56 object-cover group-hover:scale-105 transition-transform"
      />
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-xs uppercase tracking-widest text-blue-600">{service.category}</span>
            <h3 className="text-2xl font-semibold">{service.name}</h3>
          </div>
          <div className="text-right">
            <span className="text-sm text-muted-foreground">from</span>
            <p className="text-3xl font-bold text-green-600">${service.startingPrice}</p>
          </div>
        </div>
        <p className="text-muted-foreground line-clamp-2 mb-6">{service.description}</p>
        <Link href={`/services/${service.slug}`}>
          <Button className="w-full">View Details</Button>
        </Link>
      </CardContent>
    </Card>
  );
}