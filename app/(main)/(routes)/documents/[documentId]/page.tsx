"use client";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation, useQuery } from "convex/react";
import Toolbar from "../../_components/Toolbar";
import { useParams } from "next/navigation";
import Editor from "@/components/editor/Editor";
import CoverImage from "../../_components/CoverImage";

interface DocumentIdPageProps {
  params: {
    documentId: Id<"documents">;
  };
}
const page = () => {
  const params = useParams();
  const document = useQuery(api.controllers.documents.getById, {
    documentId: params.documentId as Id<"documents">,
  });
  const update = useMutation(api.controllers.documents.update);

  if (document === undefined) {
    return <p>Loading...</p>;
  }
  if (document === null) {
    return null;
  }

  const OnChange = (content: string) => {
    update({
      id: params.documentId as Id<"documents">,
      content,
    });
  };

  return (
    <div className="pb-40">
      <CoverImage url={document.coverImage} />
      <div className="md:max-w-3xl lg:max-w-4xl mx-auto">
        <Toolbar initialData={document} />
        <Editor initialContent={document.content} onChange={OnChange} />
      </div>
    </div>
  );
};

export default page;
