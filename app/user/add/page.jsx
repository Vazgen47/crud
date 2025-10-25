'use client'
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "@/lib/api";
import './page.css'

export default function AddUser() {

    const [user, setUser] = useState({
        name: '',
        email: '',
        phone: '',
        age: '',
    })

    const router = useRouter();

    const onchangeInput = (event) => {
        const {name, value} = event.target;
        setUser({...user, [name]: value});
    }

    const onSubmit = async (event) => {
        event.preventDefault();
        await axios.post('users', user);
        router.push('/');
    }

  return (
    <div className="AddUser">

        <h1>Add new user</h1>

        <form onSubmit={onSubmit}>
            <div>Name: <input type="text" name="name" value={user.name} onChange={onchangeInput} /></div>
            <div>Email: <input type="email" name="email" value={user.email} onChange={onchangeInput} /></div>
            <div>Phone: <input type="tel" name="phone" value={user.phone} onChange={onchangeInput} /></div>
            <div>Age: <input type="number" name="age" value={user.age} onChange={onchangeInput} /></div>
            <input type="submit" value="add"/>
        </form>
    </div>
  )
}
