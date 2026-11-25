import Link from "next/link";
import { logout } from "@/actions";

export function Topbar({ admin }: { admin: string }) {
  return (
    <header className="topbar">
      <div className="topbar-in">
        <Link href="/" className="brand">Spletne <span>Admin</span></Link>
        <div className="who">
          <span>{admin}</span>
          <form action={logout}><button className="secondary sm">Log out</button></form>
        </div>
      </div>
    </header>
  );
}
