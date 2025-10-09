"use client";
import { useState } from "react";
import Image from "next/image";
import Navbar from "../componentes/Navbar";

export default function PolizasPage() {
  const [polizas, setPolizas] = useState([
    {
      id: 1,
      trabajador: "Juan Pérez",
      tipo: "Seguro de Vida",
      estado: "Activo",
    },
    {
      id: 2,
      trabajador: "María López",
      tipo: "Seguro de Vida",
      estado: "Activo",
    },
    {
      id: 3,
      trabajador: "Luis Gómez",
      tipo: "Seguro de Vida",
      estado: "Jubilado",
    },
  ]);

  return (
    <main className="min-h-screen bg-green-50 text-gray-800">
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-10 bg-white shadow-md border-b border-green-200">
        <div className="flex flex-col items-center">
          <Image
            src="/images/logocfe.png"
            alt="Logo CFE"
            width={140}
            height={80}
            className="mb-4"
          />
          <h1 className="text-4xl font-extrabold text-green-800 drop-shadow-md">
            Pólizas de Vida CFE
          </h1>
          <p className="text-lg text-gray-700 mt-3 max-w-2xl">
            Consulta y simula las pólizas de seguro de vida de los trabajadores
            activos y jubilados.
          </p>
        </div>
      </section>

      {/* Tabla de Pólizas */}
      <section className="max-w-4xl mx-auto mt-10 bg-white shadow-md rounded-2xl p-6">
        <h2 className="text-2xl font-semibold text-green-700 mb-4 text-center">
          Simulador de Pólizas
        </h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-green-100">
              <th className="p-3 border-b">ID</th>
              <th className="p-3 border-b">Trabajador</th>
              <th className="p-3 border-b">Tipo de póliza</th>
              <th className="p-3 border-b">Estado</th>
            </tr>
          </thead>
          <tbody>
            {polizas.map((p) => (
              <tr key={p.id} className="hover:bg-green-50">
                <td className="p-3 border-b">{p.id}</td>
                <td className="p-3 border-b">{p.trabajador}</td>
                <td className="p-3 border-b">{p.tipo}</td>
                <td className="p-3 border-b">{p.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Botón de regreso */}
      <div className="text-center mt-10">
        <a href="/inicio">
          <button className="bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105">
            ⬅ Regresar al inicio
          </button>
        </a>
      </div>

      {/* Pie de página */}
      <footer className="bg-green-800 text-white text-center py-4 mt-12 shadow-inner">
        <p className="text-sm tracking-wide">
          © 2025 Comisión Federal de Electricidad | Todos los derechos
          reservados.
        </p>
      </footer>
    </main>
  );
}
