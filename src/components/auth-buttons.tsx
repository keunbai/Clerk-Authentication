"use client";

import { SignInButton, SignOutButton, SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";

export default function AuthButtons() {
  return (
    <div className="flex items-center gap-4">
      <SignedOut>
        <SignInButton>
          <button className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700">
            Sign In
          </button> 
        </SignInButton>
        <SignUpButton>
          <button className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700">
            Sign Up
          </button> 
        </SignUpButton>        
      </SignedOut>
      <SignedIn>
        <Link href="/user-profile">Profile</Link>
        <SignOutButton />
      </SignedIn>
    </div>
  );
}
