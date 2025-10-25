'use client'
import Link from 'next/link'
import './Users.css'
export default function Users({users, removeUser}) {
    
  return (
    <div>
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Age</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    users.map(elem => (
                        <tr key={elem.id}>
                            <td>{elem.id}</td>
                            <td>{elem.name}</td>
                            <td>{elem.email}</td>
                            <td>{elem.phone}</td>
                            <td>{elem.age}</td>
                            <td>
                                <Link href={`/user/edit/${elem.id}`}>Edit</Link>
                                <button onClick={() => removeUser(elem.id)}>Remove</button>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    </div>
  )
}

