//! (From 90tut) Case1 - Define and Protect Admin Routes

import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)"]);
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, redirectToSignIn, sessionClaims } = await auth();

  // Redirect unauthenticated users to Clerk sign-in for non-public routes.
  if (!userId && !isPublicRoute(req)) {
    // Add custom logic to run before redirecting

    return redirectToSignIn();
  }

  // If this is an admin route and the user does not have the 'admin' role, redirect.
  if (isAdminRoute(req) && sessionClaims?.metadata?.role !== "admin") {
    //console.log(`Role: ${role}, Middleware: Admin access denied. Redirecting to home page.`);

    const url = new URL("/", req.url);
    return NextResponse.redirect(url);
  }

  //console.log("Middleware: Access granted.");    
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};



//! (From 90tut) Case2 - Define and Protect Admin Routes 
//!   - [Copilot] Robust Role Extraction from Session Claims (independent of Clerk version)
/*
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)"]);
const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, redirectToSignIn, sessionClaims } = await auth();

  // Redirect unauthenticated users to Clerk sign-in for non-public routes.
  if (!userId && !isPublicRoute(req)) {
    // Add custom logic to run before redirecting

    return redirectToSignIn();
  }

  // Determine role from possible Clerk session claim shapes.
  //   - Newer Clerk versions may expose publicMetadata; older examples used metadata.
  //   - sessionClaims can have different shapes depending on Clerk version; extract role safely.
  const getRoleFrom = (obj: unknown): string | undefined => {
    if (!obj || typeof obj !== 'object') return undefined;

    const o = obj as Record<string, unknown>;

    // Check common nesting used by Clerk across versions
    const publicMetadata = o.publicMetadata as Record<string, unknown> | undefined;
    if (publicMetadata && typeof publicMetadata.role === 'string') return publicMetadata.role;

    const metadata = o.metadata as Record<string, unknown> | undefined;
    if (metadata && typeof metadata.role === 'string') return metadata.role;

    if (typeof o.role === 'string') return o.role;

    return undefined;
  };

  const role = getRoleFrom(sessionClaims);

  // If this is an admin route and the user does not have the 'admin' role, redirect.
  if (isAdminRoute(req) && role !== "admin") {
    //console.log(`Role: ${role}, Middleware: Admin access denied. Redirecting to home page.`);

    const url = new URL("/", req.url);
    return NextResponse.redirect(url);
  }

  //console.log("Middleware: Access granted.");  
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};
*/

