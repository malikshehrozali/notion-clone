"use client";

import {
  ChevronLeft,
  MenuIcon,
  PlusCircle,
  Search,
  SunMoon,
  Trash,
} from "lucide-react";
import { useParams, usePathname } from "next/navigation";
import { ElementRef, useEffect, useRef, useState } from "react";
import { useMediaQuery } from "usehooks-ts";
import { cn } from "@/lib/utils";
import UserItem from "./UserItem";
import { api } from "@/convex/_generated/api";
import { useMutation } from "convex/react";
import Items from "./Items";
import { toast } from "sonner";
import DocumentList from "./DocumentList";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import TrashBox from "./TrashBox";
import { useTheme } from "next-themes";
import Navbar from "./Navbar";

const Naviagation = () => {
  const params = useParams();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const pathname = usePathname();
  const isResizingRef = useRef(false);
  const sidebarRef = useRef<ElementRef<"aside">>(null);
  const navbarRef = useRef<ElementRef<"div">>(null);
  const [isReseting, setIsReseting] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(isMobile);
  const createDocument = useMutation(api.controllers.documents.createDocument);

  useEffect(() => {
    if (isMobile) {
      collapse();
    } else {
      resetWidth();
    }
  }, [isMobile]);
  useEffect(() => {
    if (isMobile) {
      collapse();
    }
  }, [pathname, isMobile]);

  const handleMouseDown = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    event.preventDefault();
    event.stopPropagation();
    isResizingRef.current = true;
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };
  const handleMouseMove = (event: MouseEvent) => {
    if (!isResizingRef.current) return;
    let newWidth = event.clientX;
    if (newWidth < 240) newWidth = 240;
    if (newWidth > 480) newWidth = 480;
    if (sidebarRef.current && navbarRef.current) {
      sidebarRef.current.style.width = `${newWidth}px`;
      navbarRef.current.style.left = `${newWidth}px`;
      navbarRef.current.style.width = `calc(100% - ${newWidth}px)`;
    }
  };
  const handleMouseUp = () => {
    isResizingRef.current = false;
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };
  const resetWidth = () => {
    if (sidebarRef.current && navbarRef.current) {
      setIsCollapsed(false);
      setIsReseting(true);
      sidebarRef.current.style.width = isMobile ? "100%" : "240px";
      navbarRef.current.style.setProperty(
        "left",
        isMobile ? "100%" : "240px",
        "important"
      );
      navbarRef.current.style.setProperty(
        "width",
        "calc(100% - 240px)",
        "important"
      );
      setTimeout(() => {
        setIsReseting(false);
      }, 300);
    }
  };
  const collapse = () => {
    if (sidebarRef.current && navbarRef.current) {
      setIsCollapsed(true);
      setIsReseting(true);
      sidebarRef.current.style.width = "0";
      navbarRef.current.style.setProperty("left", "0", "important");
      navbarRef.current.style.setProperty("width", "0", "important");
      setTimeout(() => {
        setIsReseting(false);
      }, 300);
    }
  };
  const { setTheme, theme } = useTheme();
  const handleThemeColor = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  return (
    <>
      <aside
        ref={sidebarRef}
        className={cn(
          "group/sidebar relative w-60 flex flex-col z-999 h-full bg-secondary overflow-y-auto ",
          isReseting && "transition-all duration-300 ease-in-out",
          isMobile && "w-0"
        )}
      >
        <div
          onClick={collapse}
          role="button"
          className={cn(
            "absolute top-4 right-2 opacity-0  group-hover/sidebar:opacity-100 hover:bg-foreground/10 rounded transition ",
            isMobile && "opacity-100"
          )}
        >
          <ChevronLeft />
        </div>
        <div className="">
          <UserItem />
          {/* <Items label="Search" icon={Search} isSearch onClick={() => {}} /> */}
          <Items
            label="Change Theme!"
            icon={SunMoon}
            onClick={() => handleThemeColor()}
          />
          <Items
            label="Create New Note!"
            onClick={() => {
              const promise = createDocument({ title: "Another for text" });
              toast.promise(promise, {
                loading: "Creating New Note...",
                success: "Created New Note!",
                error: "Failed to create new Note!",
              });
            }}
            icon={PlusCircle}
          />
          <Popover>
            <PopoverTrigger className="w-full mt-4">
              <Items label="Trash" icon={Trash} />
            </PopoverTrigger>
            <PopoverContent
              className="p-0 w-72"
              side={isMobile ? "bottom" : "right"}
            >
              <TrashBox />
            </PopoverContent>
          </Popover>
        </div>
        <div
          className="opacity-0 group-hover/sidebar:opacity-100 transition cursor-ew-resize absolute top-0 right-0 w-1 h-full bg-primary/10"
          onMouseDown={handleMouseDown}
          onClick={resetWidth}
        />
        <DocumentList level={0} />
        <Items
          label="Add Note!"
          onClick={() => {
            const promise = createDocument({ title: "Another for text" });
            toast.promise(promise, {
              loading: "Creating New Note...",
              success: "Created New Note!",
              error: "Failed to create new Note!",
            });
          }}
          icon={PlusCircle}
        />
      </aside>
      <div
        className={cn(
          "absolute top-0 z-9999 left-60 w-[calc(100%-240px)] transition h-full pointer-events-none",
          isReseting && "transition-all ease-in-out duration-300",
          isMobile && "left-0 w-full"
        )}
        ref={navbarRef}
      >
        {!!params.documentId ? (
          <div className="w-full pointer-events-auto">
            <Navbar isCollapsed={isCollapsed} onResetWidth={resetWidth} />
          </div>
        ) : (
          <div className="pointer-events-auto">
            <nav>
              {isCollapsed && (
                <MenuIcon
                  role="button"
                  onClick={resetWidth}
                  className="hover:bg-foreground/10 p-2 rounded text-muted-foreground"
                  size={36}
                />
              )}
            </nav>
          </div>
        )}
      </div>
    </>
  );
};

export default Naviagation;
