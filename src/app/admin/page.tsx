//! Step 4
/*
export default function Admin() {
  return (
    <div>
      <h1>Protected Admin Dashboard</h1>
      <p>Only users with the &apos;admin&apos; role can access this page.</p>      
    </div>
  );
}
*/

//! Step 5 (W/O Styling)
/*
import { clerkClient } from "@clerk/nextjs/server";
import { setRole, removeRole } from "./actions";

export default async function Admin() {
  const client = await clerkClient();
  const users = (await client.users.getUserList()).data;
  console.log('Users:', users);

  return (
    <>
      {users.map((user) => {
        return (
          <div key={user.id}>
            <div>
              <div>
                {user?.firstName} {user?.lastName}
              </div>

              <div>
                {
                  user.emailAddresses.find(
                    (email) => email.id === user.primaryEmailAddressId
                  )?.emailAddress
                }
              </div>

              <div>
                {user.publicMetadata.role as string}
              </div>
            </div>

            <div>
              <form action={setRole}>
                <input type="hidden" name="id" value={user.id} />
                <input type="hidden" name="role" value="admin" />
                <button type="submit">Make Admin</button>                
              </form>  

              <form action={setRole}>
                <input type="hidden" name="id" value={user.id} />
                <input type="hidden" name="role" value="moderator" />
                <button type="submit">Make Moderator</button>                
              </form>

              <form action={removeRole}>
                <input type="hidden" name="id" value={user.id} />
                <button type="submit">Remove Role</button>                
              </form>
            </div>
          </div>
        );
      })}
    </>
  );
}
*/


//! Step 5 (W/ Styling)

import { clerkClient } from "@clerk/nextjs/server";
import { setRole, removeRole } from "./actions";

export default async function Admin() {
  const client = await clerkClient();
  const users = (await client.users.getUserList()).data;
  //console.log('Users:', users);

  return (
    <>
      {users.map((user) => (
        <div
          key={user.id}
          className={`flex items-center justify-between gap-4 p-4 ${
            users.indexOf(user) % 2 === 0
              ? "bg-neutral-50 dark:bg-neutral-800"
              : "bg-white dark:bg-neutral-900"
          }`}            
        >
          <div className="flex gap-8">
            <div className="dark:text-neutral-200">
              {user?.firstName} {user?.lastName}
            </div>

            <div className="dark:text-neutral-200">
              {
                user.emailAddresses.find(
                  (email) => email.id === user.primaryEmailAddressId
                )?.emailAddress
              }
            </div>

            <div className="dark:text-neutral-200">
              {user.publicMetadata.role as string}
            </div>
          </div>

          <div className="flex gap-2">
            <form action={setRole} className="inline">
              <input type="hidden" name="id" value={user.id} />
              <input type="hidden" name="role" value="admin" />
              <button 
                className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700"
                type="submit"
              >
                Make Admin
              </button>                
            </form>  

            <form action={setRole} className="inline">
              <input type="hidden" name="id" value={user.id} />
              <input type="hidden" name="role" value="moderator" />
              <button 
                className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700"
                type="submit"
              >
                Make Moderator
              </button>                
            </form>

            <form action={removeRole} className="inline">
              <input type="hidden" name="id" value={user.id} />
              <button 
                className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700"
                type="submit"
              >
                Remove Role
              </button>                
            </form>
          </div>
        </div>
      ))}
    </>
  );
}
