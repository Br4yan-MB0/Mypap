import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Users, MessageSquare, User } from "lucide-react";
import { supabase } from "../lib/supabase.js";
import { useEffect, useState } from "react";
import type { User as SupabaseUser } from "@supabase/supabase-js";

const Navbar = () => {
  const [user, setUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
              <MapPin className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Selworkap
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/map"
              className="flex items-center space-x-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              <MapPin className="w-4 h-4" />
              <span>Mapa</span>
            </Link>
            <Link
              to="/workers"
              className="flex items-center space-x-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              <Users className="w-4 h-4" />
              <span>Trabalhadores</span>
            </Link>
            <Link
              to="/feed"
              className="flex items-center space-x-2 text-foreground/80 hover:text-foreground transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Feed</span>
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/profile">
                  <Button variant="ghost" size="icon">
                    <User className="w-5 h-5" />
                  </Button>
                </Link>
                <Button onClick={handleSignOut} variant="outline">
                  Sair
                </Button>
              </>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="ghost">Entrar</Button>
                </Link>
                <Link to="/auth?mode=signup">
                  <Button className="gradient-primary shadow-glow">
                    Registar
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
