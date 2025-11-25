import React from "react";

interface User {
  id: number;
  name: string;
}

const UsersPage = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users",
    {next:{revalidate:10}});

/* 
fetch(url) with no options =	Fully dynamic (SSR) — executed on every request
fetch(url, { cache: "force-cache" })	= Fully static — cached forever (SSG)
fetch(url, { cache: "no-store" })	= Fully dynamic (SSR)
fetch(url, { next: { revalidate: X }}) = ISR (Static with periodic background revalidation)
 */

  const users: User[] = await res.json();

  return (
    <>
      <h1>Users</h1>
      <p>{new Date().toLocaleTimeString()}</p>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  );
};

export default UsersPage;
