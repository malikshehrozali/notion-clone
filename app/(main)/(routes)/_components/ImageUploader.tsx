"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload } from "lucide-react";
import { Doc } from "@/convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";

interface ImageUploaderProps {
  initialData: Doc<"documents">;
}
export default function ImageUploader({ initialData }: ImageUploaderProps) {
  const update = useMutation(api.controllers.documents.update);
  const filePickerRef = useRef<HTMLInputElement>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const openFilePicker = () => {
    filePickerRef.current?.click();
  };

  const onFileInputChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    event.preventDefault();

    const file = event.target.files?.[0];
    if (!file) return;

    // Preview image
    const previewUrl = URL.createObjectURL(file);
    setImageUrl(previewUrl);

    // Create FormData (this is multipart/form-data)
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/uploadOnCloudinary", {
      method: "POST",
      body: formData, // ✅ CORRECT
    });

    if (!res.ok) {
      toast.error("Upload failed");
      return;
    }

    const data = await res.json();

    if (data.url) {
      await update({
        id: initialData._id,
        coverImage: data.url,
      });

      toast.success("Image uploaded successfully!");
    }
  };

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  useEffect(() => {
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);

  const onDropFiles = (event: React.DragEvent) => {
    event.preventDefault();
    const droppedFiles = event.dataTransfer.files;
    if (droppedFiles) {
      console.log("Files dropped:", droppedFiles);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-y-6">
      <Card
        className="group flex max-h-[70vh] w-full flex-col items-center justify-center gap-4 py-8 border-dashed text-sm cursor-pointer hover:bg-muted/50 transition-colors"
        onDragOver={onDragOver}
        onDrop={onDropFiles}
        onClick={openFilePicker}
      >
        <div className="grid space-y-3">
          <div className="flex items-center gap-x-2 text-muted-foreground">
            <Upload className="size-5" />
            <div>
              Drop files here or{" "}
              <Button
                variant="link"
                className="text-primary p-0 h-auto font-normal"
                onClick={openFilePicker}
              >
                browse files
              </Button>{" "}
              to add
            </div>
          </div>
        </div>
        <input
          ref={filePickerRef}
          type="file"
          className="hidden"
          accept="image/png,image/jpeg,image/gif"
          onChange={onFileInputChange}
        />
        <span className="text-base/6 text-muted-foreground group-disabled:opacity-50 mt-2 block sm:text-xs">
          Supported: JPG, PNG, GIF (max 10 MB)
        </span>
        {imageUrl && (
          <img
            src={imageUrl}
            onLoad={() => URL.revokeObjectURL(imageUrl)}
            alt="Uploaded"
            className="mt-4 max-h-48 w-auto"
          />
        )}
      </Card>
    </div>
  );
}
