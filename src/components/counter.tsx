"use client";

//! useAuth()

import { useState } from "react";
import { useAuth } from "@clerk/nextjs";

export const Counter = () => {
  const [count, setCount] = useState(0);

  //const { isLoaded, userId, sessionId, getToken } = useAuth();
  const { isLoaded, userId } = useAuth();
  if (!isLoaded || !userId) {  
    return null;
  }

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  );
};


//! useUser()
/*
import { useState } from "react";
import { useUser } from "@clerk/nextjs";

export const Counter = () => {
  const [count, setCount] = useState(0);

  const { isLoaded, isSignedIn, user } = useUser();  
  if (!isLoaded || !isSignedIn) {
    return null;
  }

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </>
  );
};
*/