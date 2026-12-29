"use client";
import { ChangeEvent, FormEvent, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { Alert, AlertDescription } from "../ui/alert";
import { Terminal, X } from "lucide-react";
import Link from "next/link";

import { IconLoader } from "@tabler/icons-react";
import { readProfilePhoto } from "@/lib/profile-photo";

export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [photoLoading, setPhotoLoading] = useState(false);

  async function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) {
      return;
    }

    setPhotoLoading(true);
    setError("");

    try {
      setImage(await readProfilePhoto(file));
    } catch (photoError) {
      setError(
        photoError instanceof Error
          ? photoError.message
          : "Impossible de lire la photo sélectionnée.",
      );
    } finally {
      setPhotoLoading(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    await authClient.signUp.email(
      {
        /**
         * The user email
         */
        email,
        /**
         * The user password
         */
        password,
        /**
         * remember the user session after the browser is closed.
         * @default true
         */
        name: fullname,
        image: image.trim() || undefined,
      },
      {
        onRequest: (ctx) => {
          setLoading(true);
        },
        onSuccess: (ctx) => {
          router.replace("/dashboard");
          router.refresh();
        },
        onError: (ctx) => {
          setError(ctx.error.message);
          setLoading(false);
        },
      }
    );
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="relative">
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3"
        >
          <Link href="/" aria-label="Retour à l'accueil">
            <X />
          </Link>
        </Button>
        <CardHeader>
          <CardTitle>Créer un compte</CardTitle>
          <CardDescription>Commencez avec votre nouveau compte</CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert className="mb-4 border border-red-500" variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <form onSubmit={(e) => handleSubmit(e)}>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center gap-3">
                <Avatar className="h-24 w-24">
                  <AvatarImage
                    src={image || undefined}
                    alt={fullname || "Profil"}
                  />
                  <AvatarFallback className="text-xl uppercase">
                    {fullname.trim().slice(0, 2) || "U"}
                  </AvatarFallback>
                </Avatar>
                <Label
                  htmlFor="profile-photo"
                  className="cursor-pointer rounded-md border bg-background px-4 py-2 text-sm font-medium shadow-xs hover:bg-accent"
                >
                  {photoLoading
                    ? "Lecture de la photo..."
                    : "Choisir une photo de profil"}
                </Label>
                <Input
                  id="profile-photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  disabled={photoLoading}
                  onChange={handlePhotoChange}
                />
                <p className="text-xs text-muted-foreground">
                  JPEG, PNG ou WebP. Taille maximale : 1 Mo.
                </p>
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">Nom complet</Label>
                <Input
                  onChange={(e) => setFullname(e.target.value)}
                  value={fullname}
                  id="name"
                  type="text"
                  placeholder="Votre nom complet"
                  required
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="email">Adresse e-mail</Label>
                <Input
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  id="email"
                  type="email"
                  placeholder="me@example.com"
                  required
                />
              </div>
              <div className="grid gap-3">
                <div className="flex items-center">
                  <Label htmlFor="password">Mot de passe</Label>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                    Mot de passe oublié ?
                  </a>
                </div>
                <Input
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  id="password"
                  type="password"
                  placeholder="Votre mot de passe"
                  required
                />
              </div>
              <div className="flex flex-col gap-3">
                <Button
                  disabled={loading || photoLoading}
                  type="submit"
                  className="w-full"
                >
                  {loading ? (
                    <IconLoader className="animate-spin" stroke={2} />
                  ) : (
                    "Créer un compte"
                  )}
                </Button>
              </div>
            </div>
            <div className="mt-4 text-center text-sm">
              Vous avez déjà un compte ?{" "}
              <a href="/login" className="underline underline-offset-4">
                Se connecter
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
