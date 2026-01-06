"use client";

import { useMemo } from "react";
import { PartialBlock } from "@blocknote/core";
import { BlockNoteView } from "@blocknote/mantine";
import { useCreateBlockNote } from "@blocknote/react";
import { useTheme } from "next-themes";

// Important: Import Mantine styles
import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

interface EditorProps {
  initialContent?: string;
  onChange?: (content: string) => void;
  editable?: boolean;
}

export default function Editor({
  initialContent,
  onChange,
  editable = true,
}: EditorProps) {
  // 1. Memoize initial content to prevent unnecessary re-initialization
  const initialBlocks = useMemo(() => {
    if (!initialContent) return undefined;
    try {
      return JSON.parse(initialContent) as PartialBlock[];
    } catch (e) {
      console.error("Failed to parse initial content", e);
      return undefined;
    }
  }, [initialContent]);

  // 2. Initialize the editor with advanced options
  const editor = useCreateBlockNote({
    initialContent: initialBlocks,
    // You can add custom block schemas here in the future
  });

  const update = useMutation(api.controllers.documents.update)

  const { resolvedTheme } = useTheme();
  // 3. Render the Mantine-powered view
  return (
    <div className="w-full overflow-hidden">
      <BlockNoteView
        editor={editor}
        editable={editable}
        // Change "light" to "dark" or use "auto" based on your app's theme
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        onChange={() => {
          // 4. Extract document JSON safely
          const jsonContent = JSON.stringify(editor.document, null, 2);
          onChange?.(jsonContent);
        }}
      />
    </div>
  );
}
