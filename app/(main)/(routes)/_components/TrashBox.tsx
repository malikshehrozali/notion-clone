import { Input } from "@/components/ui/input";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import { Divide, Loader, Search, Trash, Undo } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "sonner";

const TrashBox = () => {
  const params = useParams();
  const router = useRouter();
  const documents = useQuery(api.controllers.documents.getTrash);
  const restore = useMutation(api.controllers.documents.restoreTrash);
  const remove = useMutation(api.controllers.documents.deleteDocument);
  const [search, setSearch] = useState("");

  const filterDocuments = documents?.filter((document) => {
    return document.title.toLowerCase().includes(search.toLowerCase());
  });
  console.log(filterDocuments);
  const onClick = (documentId: string) => {
    router.push(`/documents/${documentId}`);
  };
  const onRestore = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    documentId: Id<"documents">
  ) => {
    event.stopPropagation();
    const promise = restore({ id: documentId });
    toast.promise(promise, {
      loading: "Restoring Note...",
      success: "Restored Note!",
      error: "Failed to restore Note!",
    });
  };

  const onRemove = (documentId: Id<"documents">) => {
    const promise = remove({ id: documentId });
    confirm("Are you sure you want to remove this note?");
    toast.promise(promise, {
      loading: "Removing Note...",
      success: "Removed Note!",
      error: "Failed to remove Note!",
    });
    if (params.documentId === documentId) {
      router.push("/documents");
    }
  };
  if (documents === undefined)
    return (
      <div>
        <Loader className="animate-spin" />
      </div>
    );
  return (
    <div className="text-sm">
      <div className="flex items-center gap-x-1 p-2">
        <Search className="h-4 w-4" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-7 px-2 focus-visible:ring-transparent bg-secondary"
          placeholder="Filter by page title..."
        />
      </div>
      <div className="mt-2 px-2">
        <p className="hidden last:block text-xs text-center text-muted-foreground pb-2">
          No Documents found.
        </p>
        {filterDocuments?.map((document) => (
          <div
            role="button"
            onClick={() => onClick(document._id)}
            key={document._id}
            className="text-sm rounded-sm w-full hover:bg-primary/5 flex items-center px-1 text-primary justify-between"
          >
            <span className="">{document.title}</span>
            <div className="flex items-center">
              <div
                role="button"
                onClick={(e) => onRestore(e, document._id)}
                className="rounded-sm p-2 hover:bg-neutral-200"
              >
                <Undo className="w-4 h-4 text-muted-foreground" />
              </div>
              <div
                role="button"
                onClick={() => onRemove(document._id)}
                className="rounded-sm p-2 hover:bg-neutral-200"
              >
                <Trash className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrashBox;
