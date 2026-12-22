import { ModeToggle } from "@/components/mode-toggle";

export default async function Page() {
  return (
    <>
      <div className="px-4 lg:px-6">
        <h1 className="text-lg font-medium">Apparence</h1>
        <p className="text-sm text-muted-foreground mb-2">
          Choisissez vos paramètres d&apos;apparence.
        </p>
        <ModeToggle />
      </div>
    </>
  );
}
