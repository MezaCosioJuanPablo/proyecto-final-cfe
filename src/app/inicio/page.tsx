// src/app/inicio/page.tsx
import Image from "next/image";
import Navbar from "../componentes/Navbar";

export default function InicioPage() {
  return (
    <main className="min-h-screen bg-green-50 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[420px] md:h-[520px] flex items-center justify-center text-white overflow-hidden">
        <Image
          src="/images/hero-cfe.jpg"
          alt="CFE Hero"
          fill
          className="object-cover object-center scale-105 brightness-75"
          priority
          quality={100}
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
            Comisión Federal de Electricidad
          </h1>
          <p className="mt-3 text-lg md:text-xl text-gray-200">
            Energía, compromiso y bienestar para nuestros trabajadores
          </p>
          <button className="mt-6 bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-6 rounded-lg shadow-lg transition-transform transform hover:scale-105">
            Conoce más
          </button>
        </div>
      </section>

      {/* Información general */}
      <section className="flex-grow p-10 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition-shadow">
          <h2 className="text-green-700 text-xl font-semibold mb-2">
            Pólizas de Vida
          </h2>
          <p className="text-gray-600">
            Consulta y actualiza las pólizas de seguro de vida de los
            trabajadores activos y jubilados.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition-shadow">
          <h2 className="text-green-700 text-xl font-semibold mb-2">
            Becas para Hijos
          </h2>
          <p className="text-gray-600">
            Registra y administra las becas otorgadas a los hijos de los
            trabajadores.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition-shadow">
          <h2 className="text-green-700 text-xl font-semibold mb-2">
            Asistencia Social
          </h2>
          <p className="text-gray-600">
            Gestiona apoyos, protección a mujeres y servicios funerarios.
          </p>
        </div>
      </section>

      {/* Pie de página */}
      <footer className="bg-green-700 text-white text-center py-6 mt-10">
        <p className="text-sm">
          © 2025 Comisión Federal de Electricidad. Todos los derechos
          reservados.
        </p>
        <div className="mt-2 space-x-4 text-sm">
          <a
            href="#"
            className="hover:underline hover:text-gray-200 transition-colors"
          >
            Términos y condiciones
          </a>
          <span>|</span>
          <a
            href="#"
            className="hover:underline hover:text-gray-200 transition-colors"
          >
            Política de privacidad
          </a>
        </div>
      </footer>
    </main>
  );
}
