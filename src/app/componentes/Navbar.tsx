// src/app/componentes/Navbar.tsx
"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-lg">CFE Portal</h1>
      <div className="flex gap-4">
        <Link href="/polizas" className="hover:underline">
          Pólizas de seguro
        </Link>
        <Link href="/becas" className="hover:underline">
          Becas
        </Link>
        <Link href="/beneficios" className="hover:underline">
          Beneficios
        </Link>
        <Link href="/" className="hover:text-red-300">
          Cerrar sesión
        </Link>
      </div>
    </nav>
  );
}
