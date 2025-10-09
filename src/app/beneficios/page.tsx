import Image from "next/image";
import Navbar from "../componentes/Navbar";
import Link from "next/link";

export default function BeneficiosPage() {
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
            Beneficios Sociales CFE
          </h1>
          <p className="text-lg text-gray-700 mt-3 max-w-2xl">
            Información sobre los apoyos y servicios sociales disponibles para
            los trabajadores de la Comisión Federal de Electricidad.
          </p>
        </div>
      </section>

      {/* Beneficios */}
      <section className="max-w-6xl mx-auto mt-10 grid md:grid-cols-3 gap-6 p-6">
        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:scale-105 transition-transform">
          <h2 className="text-green-700 text-xl font-semibold mb-2">
            Apoyos Sociales
          </h2>
          <p className="text-gray-600">
            Acceso a programas de apoyo económico, ayudas temporales y
            orientación para situaciones personales.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:scale-105 transition-transform">
          <h2 className="text-green-700 text-xl font-semibold mb-2">
            Protección a Mujeres
          </h2>
          <p className="text-gray-600">
            Programas especiales de protección y beneficios para trabajadoras y
            sus familias.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center hover:scale-105 transition-transform">
          <h2 className="text-green-700 text-xl font-semibold mb-2">
            Servicios Funerarios
          </h2>
          <p className="text-gray-600">
            Apoyo en servicios funerarios para familiares de trabajadores de la
            CFE, garantizando asistencia y cobertura.
          </p>
        </div>
      </section>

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
