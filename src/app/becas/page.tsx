"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../componentes/Navbar";
import { useState } from "react";

export default function BecasPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    nivel: "",
    promedio: "",
    tipoBeca: "",
    escuela: "",
    curp: "",
  });

  const [solicitudes, setSolicitudes] = useState<any[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSolicitudes([...solicitudes, formData]);
    setFormData({
      nombre: "",
      nivel: "",
      promedio: "",
      tipoBeca: "",
      escuela: "",
      curp: "",
    });
  };

  return (
    <main className="min-h-screen bg-green-50 text-gray-800">
      <Navbar />

      {/* Encabezado */}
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
            Simulador de Solicitud de Beca
          </h1>
          <p className="text-lg text-gray-700 mt-3 max-w-2xl">
            Ingresa los datos del estudiante para simular el registro de una
            solicitud de beca.
          </p>
        </div>
      </section>

      {/* Formulario */}
      <section className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-lg mt-10 border border-green-100">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
          <label className="font-semibold text-green-900">
            Nombre del estudiante
          </label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ejemplo: Juan Pérez"
            className="border border-green-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 text-gray-900 placeholder-gray-400"
            required
          />

          <label className="font-semibold text-green-900">CURP</label>
          <input
            type="text"
            name="curp"
            value={formData.curp}
            onChange={handleChange}
            placeholder="Ejemplo: PEJJ030405HDFRRN09"
            className="border border-green-300 p-3 rounded-md uppercase focus:outline-none focus:ring-2 focus:ring-green-600 text-gray-900 placeholder-gray-400"
            required
          />

          <label className="font-semibold text-green-900">Escuela</label>
          <input
            type="text"
            name="escuela"
            value={formData.escuela}
            onChange={handleChange}
            placeholder="Ejemplo: Secundaria Técnica #2"
            className="border border-green-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 text-gray-900 placeholder-gray-400"
            required
          />

          <label className="font-semibold text-green-900">
            Nivel educativo
          </label>
          <select
            name="nivel"
            value={formData.nivel}
            onChange={handleChange}
            className="border border-green-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 text-gray-900"
            required
          >
            <option value="">Selecciona el nivel educativo</option>
            <option value="Primaria">Primaria</option>
            <option value="Secundaria">Secundaria</option>
            <option value="Preparatoria">Preparatoria</option>
            <option value="Universidad">Universidad</option>
          </select>

          <label className="font-semibold text-green-900">
            Promedio actual
          </label>
          <input
            type="number"
            name="promedio"
            value={formData.promedio}
            onChange={handleChange}
            placeholder="Ejemplo: 9.3"
            min="0"
            max="10"
            step="0.1"
            className="border border-green-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 text-gray-900 placeholder-gray-400"
            required
          />

          <label className="font-semibold text-green-900">Tipo de beca</label>
          <select
            name="tipoBeca"
            value={formData.tipoBeca}
            onChange={handleChange}
            className="border border-green-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 text-gray-900"
            required
          >
            <option value="">Selecciona el tipo de beca</option>
            <option value="Excelencia">Beca de excelencia académica</option>
            <option value="Apoyo Económico">Beca de apoyo económico</option>
            <option value="Superior">Beca para educación superior</option>
            <option value="Discapacidad">
              Beca para hijos con discapacidad
            </option>
          </select>

          <button
            type="submit"
            className="bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105"
          >
            Enviar solicitud
          </button>
        </form>
      </section>

      {/* Tabla de solicitudes */}
      {solicitudes.length > 0 && (
        <section className="max-w-5xl mx-auto mt-12 bg-white p-8 rounded-2xl shadow-lg border border-green-100">
          <h2 className="text-2xl font-bold text-green-800 mb-4 text-center">
            Solicitudes registradas (simulación)
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full border border-green-200 text-sm text-center">
              <thead className="bg-green-700 text-white">
                <tr>
                  <th className="py-3 px-4 border">Nombre</th>
                  <th className="py-3 px-4 border">CURP</th>
                  <th className="py-3 px-4 border">Escuela</th>
                  <th className="py-3 px-4 border">Nivel</th>
                  <th className="py-3 px-4 border">Promedio</th>
                  <th className="py-3 px-4 border">Tipo de Beca</th>
                </tr>
              </thead>
              <tbody>
                {solicitudes.map((s, index) => (
                  <tr key={index} className="odd:bg-green-50 even:bg-white">
                    <td className="py-3 px-4 border">{s.nombre}</td>
                    <td className="py-3 px-4 border">{s.curp}</td>
                    <td className="py-3 px-4 border">{s.escuela}</td>
                    <td className="py-3 px-4 border">{s.nivel}</td>
                    <td className="py-3 px-4 border">{s.promedio}</td>
                    <td className="py-3 px-4 border">{s.tipoBeca}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Botón de regreso */}
      <div className="text-center mt-10">
        <Link href="/inicio">
          <button className="bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105">
            ⬅ Regresar al inicio
          </button>
        </Link>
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
