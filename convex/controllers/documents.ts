import { v } from "convex/values";
import { mutation, query } from "../_generated/server";
import { Doc, Id } from "../_generated/dataModel";
import { useMutation } from "convex/react";

export const createDocument = mutation({
  args: {
    title: v.string(),
    content: v.optional(v.string()),
    coverImage: v.optional(v.string()),
    icon: v.optional(v.string()),
    isPublished: v.optional(v.boolean()),
    isArchived: v.optional(v.boolean()),
    parentId: v.optional(v.id("documents")),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authorized");
    const clerkId = identity.subject;
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found in database");
    }

    const documentId = await ctx.db.insert("documents", {
      title: args.title,
      content: args.content,
      coverImage: args.coverImage,
      icon: args.icon,
      isPublished: args.isPublished ?? false,
      isArchived: args.isArchived ?? false,
      parentId: args.parentId,
      userId: user._id,
    });

    return documentId;
  },
});

export const getDocument = query({
  args: { parentId: v.optional(v.id("documents")) },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authorized");
    const clerkId = identity.subject;
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found in database");
    }
    const documents = await ctx.db
      .query("documents")
      .withIndex("by_parentId", (q) =>
        q.eq("userId", user._id).eq("parentId", args.parentId)
      )
      .filter((q) => q.eq(q.field("isArchived"), false))
      .order("desc")
      .collect();
    return documents;
  },
});

export const archieve = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authorized");
    const clerkId = identity.subject;
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found in database");
    }

    const existingDocument = await ctx.db.get("documents", args.id);
    if (!existingDocument) {
      throw new Error("Document not found in database");
    }
    if (existingDocument.userId !== user._id) {
      throw new Error("You are not authorized to perform this action");
    }

    const recursiveArchive = async (documentId: Id<"documents">) => {
      const children = await ctx.db
        .query("documents")
        .withIndex("by_parentId", (q) =>
          q.eq("userId", user._id).eq("parentId", documentId)
        )
        .collect();
      for (const child of children) {
        await ctx.db.patch(child._id, {
          isArchived: true,
        });
        await recursiveArchive(child._id);
      }
    };

    const documents = await ctx.db.patch("documents", args.id, {
      isArchived: true,
    });
    await recursiveArchive(args.id);
  },
});

export const getTrash = query({
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authorized");
    const clerkId = identity.subject;
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found in database");
    }
    const trashDocuments = await ctx.db
      .query("documents")
      .withIndex("by_userId", (q) => q.eq("userId", user._id))
      .filter((q) => q.eq(q.field("isArchived"), true))
      .order("desc")
      .collect();
    return trashDocuments;
  },
});

export const restoreTrash = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authorized");
    const clerkId = identity.subject;
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found in database");
    }

    const existingDocument = await ctx.db.get("documents", args.id);
    if (!existingDocument) {
      throw new Error("Document not found in database");
    }
    if (existingDocument.userId !== user._id) {
      throw new Error("You are not authorized to perform this action");
    }
    const recursiveRestore = async (documentId: Id<"documents">) => {
      const children = await ctx.db
        .query("documents")
        .withIndex("by_parentId", (q) =>
          q.eq("userId", user._id).eq("parentId", documentId)
        )
        .collect();
      for (const child of children) {
        await ctx.db.patch(child._id, {
          isArchived: false,
        });
        await recursiveRestore(child._id);
      }
    };
    const options: Partial<Doc<"documents">> = {
      isArchived: false,
    };
    if (existingDocument.parentId) {
      const parent = await ctx.db.get("documents", existingDocument.parentId);
      if (parent?.isArchived) {
        options.parentId = undefined;
      }
    }
    await ctx.db.patch(args.id, options);
    recursiveRestore(args.id);
    return existingDocument;
  },
});

export const deleteDocument = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authorized");
    const clerkId = identity.subject;
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found in database");
    }

    const existingDocument = await ctx.db.delete("documents", args.id);
    return existingDocument;
  },
});

export const getById = query({
  args: { documentId: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authorized");
    const clerkId = identity.subject;
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found in database");
    }
    const document = await ctx.db.get("documents", args.documentId);
    if (!document) {
      throw new Error("Document not found in database");
    }
    if (document.isPublished && !document.isArchived) {
      return document;
    }
    if (document.userId !== user._id) {
      throw new Error("You are not authorized to perform this action");
    }
    return document;
  },
});

export const update = mutation({
  args: {
    id: v.id("documents"),
    title: v.optional(v.string()),
    content: v.optional(v.string()),
    coverImage: v.optional(v.string()),
    icon: v.optional(v.string()),
    isPublished: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authorized");
    const clerkId = identity.subject;
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found in database");
    }
    

    const { id, ...rest } = args;
    const existingDocument = await ctx.db.get("documents", args.id);
    if (!existingDocument) {
      throw new Error("Document not found in database");
    }
    if (existingDocument.userId !== user._id) {
      throw new Error("You are not authorized to perform this action");
    }
    const documents = await ctx.db.patch("documents", args.id, rest);
    return documents;
  },
});



export const removeIcon = mutation({
  args: { id: v.id("documents") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Not authorized");
    const clerkId = identity.subject;
    const user = await ctx.db
      .query("users")
      .withIndex("by_clerkId", (q) => q.eq("clerkId", clerkId))
      .unique();

    if (!user) {
      throw new Error("User not found in database");
    }
    const existingDocument = await ctx.db.get("documents", args.id);
    if (!existingDocument) {
      throw new Error("Document not found in database");
    }
    if (existingDocument.userId !== user._id) {
      throw new Error("You are not authorized to perform this action");
    }
    const documents = await ctx.db.patch("documents", args.id, {
      icon: undefined,
    });
    return documents;
  },
});
