"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IconLoader } from "@tabler/icons-react";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

import { authClient } from "@/lib/auth-client";

import { useRouter } from "next/navigation";
import { readProfilePhoto } from "@/lib/profile-photo";

export default function Page() {
  const router = useRouter();

  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [photoLoading, setPhotoLoading] = useState(false);

  async function getUser() {
    const { data: session } = await authClient.getSession();
    return session;
  }

  useEffect(() => {
    getUser().then((data) => {
      setFullname(data?.user?.name ?? "");
      setEmail(data?.user?.email ?? "");
      setImage(data?.user?.image ?? "");
    });
  }, []);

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const { error: updateError } = await authClient.updateUser({
      name: fullname.trim(),
      image: image.trim(),
    });

    if (updateError) {
      setError(updateError.message ?? "Impossible de mettre à jour votre profil");
      setLoading(false);
      return;
    }

    setLoading(false);
    router.refresh();
  }

  return !email ? (
    <div className="px-4 lg:px-6 lg:w-1/2 grid gap-4">
      <Skeleton className="w-1/2 h-[20px] rounded-full" />
      <Skeleton className="w-2/3 h-[20px] rounded-full" />
      <Separator className="mb-4" />
      <Skeleton className="w-full h-[20px] rounded-full" />
      <Skeleton className="w-full h-[30px] rounded-full" />
      <Skeleton className="w-full h-[20px] rounded-full" />
      <Skeleton className="w-full h-[30px] rounded-full" />
      <Skeleton className="w-full h-[30px] rounded-full" />
    </div>
  ) : (
    <>
      <div className="px-4 lg:px-6">
        <h1 className="text-lg font-medium">Paramètres du compte</h1>
        <p className="text-sm text-muted-foreground mb-2">
          Modifiez les informations de votre compte
        </p>
        <Separator className="mb-4" />
        <form className="lg:w-1/2" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6">
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={image || undefined} alt={fullname || "Profil"} />
                <AvatarFallback className="text-lg uppercase">
                  {fullname.trim().slice(0, 2) || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="grid gap-2">
                <Label
                  htmlFor="profile-photo"
                  className="cursor-pointer rounded-md border bg-background px-4 py-2 text-sm font-medium shadow-xs hover:bg-accent"
                >
                  {photoLoading
                    ? "Lecture de la photo..."
                    : "Choisir une photo locale"}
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
            </div>
            <div className="grid gap-3">
              <Label htmlFor="email">Nom complet</Label>
              <Input
                onChange={(e) => setFullname(e.target.value)}
                value={fullname}
                id="name"
                type="text"
                placeholder="Nom complet"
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
                readOnly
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
                  "Enregistrer"
                )}
              </Button>
            </div>
          </div>
          <div className="mt-4 text-center text-sm">
            Mot de passe oublié ?{" "}
            <a href="#" className="underline underline-offset-4">
              Réinitialiser le mot de passe
            </a>
          </div>
        </form>
      </div>
    </>
  );
}
