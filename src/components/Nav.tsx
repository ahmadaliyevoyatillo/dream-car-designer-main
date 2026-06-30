import { Link, useRouter } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Car } from "lucide-react";

export function Nav() {
  const { user } = useAuth();
  const router = useRouter();

  const signOut = async () => {
    await supabase.auth.signOut();
    router.navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Car className="h-4 w-4" />
          </span>
          <span className="text-lg">DreamGarage</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            to="/gallery"
            className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            Galereya
          </Link>
          {user ? (
            <>
              <Link
                to="/build"
                className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                Yaratish
              </Link>
              <Link
                to="/garage"
                className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                Garajim
              </Link>
              <Button variant="ghost" size="sm" onClick={signOut}>
                Chiqish
              </Button>
            </>
          ) : (
            <Link to="/auth">
              <Button size="sm">Kirish</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
