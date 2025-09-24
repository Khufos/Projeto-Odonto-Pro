import Link from "next/link";
import { Header } from "./_components/header";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Menu, SquareMenu } from "lucide-react";
export default function Home() {
  return (
    <>

      <header className="fixed top-0 right-0 left-0 z-[999] py-4 px-6 bg-blue-200">
        <div className="container mx-auto flex itens-center justify-between">
          <Link href="/" className="text-3xl font-bold text-zinc-900">
            Odonto<span className="text-emerald-500">PRO</span>
          </Link>
          <nav className="hidden md:flex items-center">
            <a href="#">Profissionais</a>
          </nav>
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button className="text-black hover:bg-transparent" variant="ghost" size="icon">
                <Menu className="w-6 h-6" />

              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[240] sm:w-[300px] z-[9999] p-5">
              <SheetTitle>Menu</SheetTitle>
              <SheetHeader></SheetHeader>
              <SheetDescription>Veja Nossos Links</SheetDescription>
                 <nav >
                  <a href="#">Profissionais</a>
                </nav>
            
            </SheetContent>
          </Sheet>

        </div>
      </header>
    </>
  )
}