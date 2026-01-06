import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher(["/documents", ""]);
export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();
  if (!userId) {
    if (isProtectedRoute(req)) {
      return NextResponse.redirect(new URL("/", req.url));
    }
    return;
  }
});
