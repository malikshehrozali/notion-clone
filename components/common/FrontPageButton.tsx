"use client";
import { Loader } from "lucide-react";
import { Button } from "../ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";
import Link from "next/link";

const FrontPageButton = () => {
  const { isLoaded, user } = useUser();
  return (
    <>
      {isLoaded ? (
        user ? (
          <Link href={"/documents"}>
            <Button>Enter Malik Saas</Button>
          </Link>
        ) : (
          <SignInButton>
            <Button>Get Malik Saas Free</Button>
          </SignInButton>
        )
      ) : (
        <Loader className="animate-spin" />
      )}
    </>
  );
};

export default FrontPageButton;
