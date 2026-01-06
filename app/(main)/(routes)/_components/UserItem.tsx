"use client";

import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserButton, useUser } from "@clerk/nextjs";

const UserItem = () => {
  const { user } = useUser();
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex items-center text-sm p-3 w-full hover:bg-primary/5 rounded">
            <div className="gap-x-2 flex items-center max-w-37.5">
              <Avatar>
                <UserButton />
              </Avatar>
              <span className="text-start font-medium line-clamp-1">
                {user?.firstName}'s Note
              </span>
            </div>
          </div>
        </DropdownMenuTrigger>
      </DropdownMenu>
    </>
  );
};

export default UserItem;
