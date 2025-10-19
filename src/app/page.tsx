'use client'

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {db} from "@/server/index";
// import SignIn from "@/components/sign-in";
import {auth} from '@/auth'
import {redirect} from 'next/navigation'
import { useEffect } from "react";
import { trpcClient } from "@/utils/api";
// import { usersTable } from "@/server/db/schema";

export default function Home() {
// export default async function Home() {

  useEffect(()=>{
    trpcClient.hello.query()
  },[])

  // const users = await db.select().from(usersTable);
  // const users = await db.query.usersTable.findMany();

  // const session = await auth()

  const session = null;

  // if(!session?.user){
  //   redirect('/api/auth/signin')
  // }

  // console.log('session only server can see',session)


  return (
    <div className="h-screen flex justify-center items-center">
        {/* <SignIn></SignIn> */}
        <div>??{session?.user?.name}</div>
      <form className="w-full max-w-md flex flex-col gap-4">
        <h1 className="text-center text-2xl font-bold">Create App</h1>
        <Input name="name" placeholder="App Name"></Input>
        <Textarea name="description" placeholder="Description"></Textarea>
        <Button type="submit">Click me</Button>
        {/* {
          users.map(user=>(<div key={user.id}>{user.name}</div>))
        } */}
      </form>
    </div>
  );
}
