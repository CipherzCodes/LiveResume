"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function TopNav() {
  const [loggedIn, setLoggedIn] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setLoggedIn(!!data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setLoggedIn(!!session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const linkClass = (href: string) =>
    `transition hover:text-text ${
      pathname === href ? "text-text" : "text-muted"
    }`;

  return (
    <nav className="no-print sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-border">
      <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Left */}
        <Link
          href="/"
          className="text-sm font-medium tracking-tight text-text hover:opacity-80 transition"
        >
          Jeyesh Vishnu
        </Link>

        {/* Right */}
        <div className="flex items-center gap-6 text-sm">
          <Link href="/" className={linkClass("/")}>
            Resume
          </Link>

          <Link
            href="/resume/preview"
            className={linkClass("/resume/preview")}
          >
            Preview
          </Link>

          {loggedIn ? (
            <>
              <Link href="/edit" className={linkClass("/edit")}>
                Edit
              </Link>

              <button
                onClick={() => supabase.auth.signOut()}
                className="text-muted hover:text-text transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className={linkClass("/login")}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
