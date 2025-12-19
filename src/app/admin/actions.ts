"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

import { Roles } from "../../../types/globals";

export async function setRole(formData: FormData) {
  const { sessionClaims } = await auth();

  // Check that the user trying to set the role is an admin
  if (sessionClaims?.metadata?.role !== "admin") {
    throw new Error("Not Authorized");
  }

  const client = await clerkClient();  // Clerk 접속
  const id = formData.get("id") as string;
  const role = formData.get("role") as Roles;

  // Update the user's role in publicMetadata
  // (Clerk 內 user role 저장하는 storage space(= publicMetadata) 접속 후 role key 값 업데이트)
  try {
    await client.users.updateUser(id, {
      publicMetadata: { role },
    });

    revalidatePath("/admin");  // Automatically update the /admin UI after role change
  } catch {
    throw new Error("Failed to set role");
  }
}

export async function removeRole(formData: FormData) {
  const { sessionClaims } = await auth();

  if (sessionClaims?.metadata?.role !== "admin") {
    throw new Error("Not Authorized");
  }

  const client = await clerkClient();
  const id = formData.get("id") as string;

  try {
    await client.users.updateUser(id, {
      publicMetadata: { role: null },
    });

    revalidatePath("/admin");
  } catch {
    throw new Error("Failed to remove role");
  }
}
