"use client";

import { Doc, Id } from "@/convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/convex/_generated/api";
import Items from "./Items";
import { cn } from "@/lib/utils";
import { FileIcon } from "lucide-react";
import Loading from "@/app/loading";

interface DocumentListProps {
  parentDocumentId?: Id<"documents">;
  level: number;
  data?: Doc<"documents">[];
}

const DocumentList = ({ parentDocumentId, level = 0 }: DocumentListProps) => {
  const params = useParams();
  const router = useRouter();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const onExpand = (documentId: string) => {
    setExpanded((prevExpanded) => ({
      ...prevExpanded,
      [documentId]: !prevExpanded[documentId],
    }));
  };
  const documents = useQuery(api.controllers.documents.getDocument, {
    parentId: parentDocumentId,
  });
  const redirect = (documentId: string) => {
    router.push(`/documents/${documentId}`);
  };
  if (!documents)
    return (
      <>
        <Items.Skeleton level={level} />
        {level == 0 && (
          <>
            <Items.Skeleton level={level} />
            <Items.Skeleton level={level} />
          </>
        )}
      </>
    );
  return (
    <>
      <p
        style={{ paddingLeft: level ? `${level * 12 + 25}px` : "12px" }}
        className={cn(
          "hidden text-sm font-medium text-muted-foreground/80",
          level == 0 && "hidden",
          expanded && "last:block"
        )}
      >
        No Pages Inside
      </p>
      {documents?.map((doc) => (
        <div key={doc._id}>
          <Items
            id={doc._id}
            onClick={() => redirect(doc._id)}
            label={doc.title}
            icon={FileIcon}
            documentIcon={doc.icon}
            active={params.documentId === doc._id}
            level={level}
            onExpand={() => onExpand(doc._id)}
            expanded={expanded[doc._id]}
          />
          {expanded[doc._id] && (
            <DocumentList parentDocumentId={doc._id} level={level + 1} />
          )}
        </div>
      ))}
    </>
  );
};

export default DocumentList;
