"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { json } from "stream/consumers";
import { getUsers } from "./lib/actions/users";
import styles from "./home.module.css";
export default function Home() {

  let [users,setUsers] = useState([])
  
useEffect(()=>{
  getUsers().then((data)=>{
    if(!data ||data.error){
      console.error("Error fetching users:", data.error);
    }
    setUsers(data);
  })
},[])

  return (
    <div>
        <h1>Home</h1>
        {
          users.map((user : any) => (
            <div key={user.id} className={styles.user}>
              <h2>{user.name}</h2>
              <h3>{user.username}</h3>
              <p>{user.email}</p>
              <p>{user.address.city}</p>
            </div>
          ))
        }
    </div>
  );
}
