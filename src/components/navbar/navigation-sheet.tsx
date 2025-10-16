import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";
import { techProducts, techSolutions } from "./config";
import { Logo } from "./logo";

export const NavigationSheet = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon">
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className="px-6 py-3">
        <Logo />

        <div className="mt-12 text-base space-y-4">
          <Link href="/" className="inline-block">
            Home
          </Link>

          <div>
            <div className="font-bold">Products</div>
            <ul className="mt-2 space-y-3 ml-1 pl-4 border-l">
              {techProducts.map((product) => (
                <li key={product.title}>
                  <Link href="/products" className="flex items-center gap-2">
                    <product.icon className="h-5 w-5 mr-2 text-muted-foreground" />
                    {product.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="font-bold">Solutions</div>
            <ul className="mt-2 space-y-3 ml-1 pl-4 border-l">
              {techSolutions.map((solution) => (
                <li key={solution.title}>
                  <Link href="/solutions" className="flex items-center gap-2">
                    <solution.icon className="h-5 w-5 mr-2 text-muted-foreground" />
                    {solution.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <Link href="/docs" className="inline-block">
            Documentation
          </Link>

          <Link href="/pricing" className="inline-block">
            Pricing
          </Link>

          <Link href="/company" className="inline-block">
            Company
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
};
