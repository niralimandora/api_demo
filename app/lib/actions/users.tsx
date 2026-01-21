//server action

"use server";

import { error } from "console";
import { redirect } from "next/navigation";

export async function getUsers(){

    try{
        let response = await fetch('https://jsonplaceholder.typicode.com/users');
        let data = await response.json();
    return data;
    }
    catch(e : any){
       redirect("/test");
    }
}