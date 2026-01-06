"use client";
import {
  ClerkLoading,
  SignedIn,
  SignedOut,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { Loader, Menu, MonitorCloud } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { ThemeChanger } from "./ThemeChanger";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sign } from "crypto";
import { Authenticated, Unauthenticated } from "convex/react";

const Header = () => {
  const { setTheme } = useTheme();
  const threshold = 10;
  const [scroll, setScroll] = useState<boolean>(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > threshold) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold]);
  return (
    <>
      {/* header for large screens */}
      <div
        className={`hidden lg:flex items-center justify-between px-5 h-[10vh] w-full fixed top-0 z-50 ${
          scroll ? "border-b shadow-sm" : ""
        }`}
      >
        <div className="flex items-center text-3xl gap-2">
          <MonitorCloud size={36} />
          <Link href="/">
            <h1 className="font-bold">Malik Saas</h1>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <ClerkLoading>
            <Loader className="animate-spin" />
          </ClerkLoading>
          <Unauthenticated>
            <SignedOut>
              <SignInButton mode="modal" />
              <SignUpButton mode="modal">
                <Button>Sign Up</Button>
              </SignUpButton>
            </SignedOut>
          </Unauthenticated>
          <Authenticated>
            <SignedIn>
              <UserButton />
              <Link href="/documents">
                <Button>Dashboard</Button>
              </Link>
            </SignedIn>
          </Authenticated>
          <ThemeChanger />
        </div>
      </div>
      {/* header for small screens */}
      <div className="lg:hidden flex items-center justify-between px-5 h-[10vh] w-full">
        <div className="flex items-center justify-center text-3xl gap-2">
          <MonitorCloud size={36} />
          <Link href="/">
            <h1 className="font-semibold">Malik Saas</h1>
          </Link>
        </div>
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Menu />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>
                <SignedOut>
                  <SignInButton />
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Link href="/dashboard">Dashboard</Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("light")}>
                Light
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>
                Dark
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </>
  );
};

export default Header;
