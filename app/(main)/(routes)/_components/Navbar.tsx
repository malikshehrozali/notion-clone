import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { MenuIcon } from "lucide-react";
import { useParams } from "next/navigation";
import Title from "./Title";
import Menu from "./Menu";

interface NavbarProps {
  isCollapsed: boolean;
  onResetWidth: () => void;
}

const Navbar = ({ isCollapsed, onResetWidth }: NavbarProps) => {
  const params = useParams();
  const document = useQuery(api.controllers.documents.getById, {
    documentId: params.documentId as Id<"documents">,
  });
  if (document === undefined) {
    return (
      <div className="bg-background dark:bg-[#1F1F1F] w-full flex items-center gap-x-4 px-3 py-2 h-[10vh]">
        <Title.Skeleton />
      </div>
    );
  }
  if (document === null) {
    return null;
  }

  return (
    <>
      <nav className="bg-background dark:bg-[#1F1F1F] w-full flex items-center gap-x-4 px-3 py-2">
        {isCollapsed && (
          <div>
            <MenuIcon onClick={onResetWidth} role="button" className="" />
          </div>
        )}
        <div className="flex items-center justify-between w-full">
          <Title document={document} />
          <Menu document={document} />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
