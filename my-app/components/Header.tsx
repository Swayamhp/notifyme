import Button from "./ui/Button";
import Image from "next/image";

export default function Header() {
  return (
    <header className="flex text-white items-center bg-primary justify-between px-8 py-4 ">
      
    <Image
        src="/logo.svg"
        alt="Logo"
        width={160}
        height={60}
      />

      <nav className="flex items-center gap-6">
        <a className="opacity-90 hover:opacity-100">Features</a>
        <a className="opacity-90 hover:opacity-100">Pricing</a>
        <a className="opacity-90 hover:opacity-100">Docs</a>
        <Button width={100} height={45}>
          <a href="auth/login">Sign-in</a>
        </Button>      </nav>
    </header>
  );
}
