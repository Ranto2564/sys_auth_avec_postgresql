import { auth } from "@/lib/auth";
import { headers } from "next/headers";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { HomeMouseBackground } from "@/components/home-mouse-background";
import {
  IconChevronRight,
  IconLockSquareRoundedFilled,
  IconShieldCheckFilled,
} from "@tabler/icons-react";

export default async function page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden">
      <HomeMouseBackground />
      <header className="border-b">
        <div className="container  flex h-16 items-center justify-between">
          <div className="flex items-center ">
            <span className="font-bold text-xl">Better-Auth</span>
          </div>
          <nav className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <ModeToggle />
              {session?.user ? (
                <a href="/dashboard">
                  <Button variant="outline" size="sm">
                    Tableau de bord
                  </Button>
                </a>
              ) : (
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    Se connecter
                  </Button>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </header>

      <section className="py-20">
        <div className="container flex flex-col items-center text-center gap-6">
          <IconShieldCheckFilled size={64} className="text-primary" />
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl">
            Kit de démarrage Next.js + Better Auth + Prisma
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Better Auth est une solution d&apos;authentification complète pour
            vos projets Next.js, propulsée par Prisma et conçue avec Shadcn UI.
          </p>
          <div className="flex gap-4 mt-4">
            <a
              target="_blank"
              href="https://github.com/Ranto2564/sys_auth_avec_postgresql"
              rel="noopener noreferrer"
            >
              <Button size="lg" className="gap-2">
                Cloner le dépôt <IconChevronRight size={18} />
              </Button>
            </a>
            <Link href="/login">
              <Button size="lg" variant="outline">
                Essayer la démonstration
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t py-10 mt-auto">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <IconLockSquareRoundedFilled size={20} className="text-primary" />
            <span className="font-bold">Kit de démarrage Auth</span>
          </div>
          <div className="flex gap-8">
            <a
              href="https://github.com/Ranto2564"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Github
            </a>
            <a
              href="https://portfolioranto.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Portfolio
            </a>
            <a
              href="#"
              target="_blank"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Contact
            </a>
          </div>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ranto Heritina
          </div>
        </div>
      </footer>
    </div>
  );
}
