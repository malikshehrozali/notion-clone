"use client";

import Image from "next/image";
import { useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";

const page = () => {
  const createDocument = useMutation(api.controllers.documents.createDocument);
  const { user } = useUser();
  return (
    <div className="h-full flex flex-col items-center justify-center space-y-4">
      <Image
        src="/woman doing yoga.png"
        alt="work image"
        width={700}
        height={700}
        className="dark:invert"
      />
      <h3 className="text-lg font-medium">
        Welcome to {user?.firstName || "Guest"}&apos;s Notes!
      </h3>
      <Button
        onClick={() => {
          const promise = createDocument({ title: "Another for text" });
          toast.promise(promise, {
            loading: "Creating New Note...",
            success: "Created New Note!",
            error: "Failed to create new Note!",
          });
        }}
      >
        <PlusIcon />
        Create A Note
      </Button>
    </div>
  );
};

export default page;
