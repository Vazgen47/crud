'use client'
import { useState, useEffect } from "react";
import axios from "@/lib/api";
import Users from "@/components/home/Users";
import './page.css';

export default function Home() {

  const [users, setUsers] = useState(null);

  useEffect(() => {
    LoadingData();
  }, [])

  const LoadingData = async () => {
    const res = await axios.get('users');
    setUsers(res.data);
  }
  

  const removeUser = async (id) => {
    await axios.delete(`users/${id}`);
    setUsers(users.filter(elem => elem.id !== id));
  }

  return (
    <div>
      <h1>Users</h1>
      {users && <Users users={users} removeUser={removeUser}/>}
    </div>
  )
}
