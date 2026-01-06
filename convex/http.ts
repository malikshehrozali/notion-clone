import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { internal } from "./_generated/api";
import { Webhook } from "svix";

const http = httpRouter();

http.route({
  path: "/clerk-users-webhook",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const payloadString = await request.text();
    const headerPayload = request.headers;

    // 1. Get headers for Svix verification
    const svix_id = headerPayload.get("svix-id");
    const svix_timestamp = headerPayload.get("svix-timestamp");
    const svix_signature = headerPayload.get("svix-signature");

    if (!svix_id || !svix_timestamp || !svix_signature) {
      return new Response("Missing svix headers", { status: 400 });
    }

    // 2. Verify the webhook signature
    // Ensure CLERK_WEBHOOK_SECRET is set in your Convex Dashboard
    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET || "");
    let evt: any;

    try {
      evt = wh.verify(payloadString, {
        "svix-id": svix_id,
        "svix-timestamp": svix_timestamp,
        "svix-signature": svix_signature,
      });
    } catch (err) {
      console.error("Webhook verification failed", err);
      return new Response("Error occurred", { status: 400 });
    }

    // 3. Handle the events
    const eventType = evt.type;

    if (eventType === "user.created" || eventType === "user.updated") {
      const {
        id,
        email_addresses,
        first_name,
        last_name,
        image_url,
        public_metadata,
      } = evt.data;

      // Extract role from Clerk Public Metadata

      await ctx.runMutation(internal.controllers.users.upsertUser, {
        clerkId: id,
        email: email_addresses[0]?.email_address,
        name: `${first_name || ""} ${last_name || ""}`.trim(),
        imageUrl: image_url,
      });
    }

    if (eventType === "user.deleted") {
      const { id } = evt.data;
      await ctx.runMutation(internal.controllers.users.deleteUser, {
        clerkId: id!,
      });
    }

    return new Response("Webhook processed successfully", { status: 200 });
  }),
});

export default http;
