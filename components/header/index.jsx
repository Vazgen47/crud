import Link from "next/link";
import './style.css'
export default function Header() {
  return (
    <header>
        <Link href={'/'} className="logo">Next  CRUD App</Link>
        <Link href={'/user/add'} className="add">Add new user</Link>
    </header>
  )
}
