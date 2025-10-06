// src/app/inicio/page.tsx
import Image from "next/image";
import Navbar from "../componentes/Navbar";

export default function InicioPage() {
  return (
    <main className="min-h-screen bg-green-50">
      <Navbar />

      {/* Hero Section */}
      <section className="text-center py-12 bg-white shadow-md">
        <div className="flex flex-col items-center">
          <Image
            src="/images/logocfe.png"
            alt="Logo CFE"
            width={500}
            height={300}
            className="mb-4"
          />

          <p className="text-gray-600 mt-2 max-w-2xl">
            Bienvenido al sistema web de administración de pólizas, becas y
            beneficios sociales de los trabajadores de la CFE. Aquí podrás
            consultar, registrar y actualizar información de manera rápida y
            segura.
          </p>
        </div>
      </section>

      {/* Información general */}
      <section className="p-10 grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-8">
        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h2 className="text-green-700 text-xl font-semibold mb-2">
            Pólizas de Vida
          </h2>
          <p className="text-gray-600">
            Consulta y actualiza las pólizas de seguro de vida de los
            trabajadores activos y jubilados.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h2 className="text-green-700 text-xl font-semibold mb-2">
            Becas para Hijos
          </h2>
          <p className="text-gray-600">
            Registra y administra las becas otorgadas a los hijos de los
            trabajadores.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h2 className="text-green-700 text-xl font-semibold mb-2">
            Asistencia Social
          </h2>
          <p className="text-gray-600">
            Gestiona apoyos, protección a mujeres y servicios funerarios.
          </p>
        </div>
      </section>

      {/* Pie de página */}
      <footer className="bg-green-700 text-white text-center py-4 mt-10">
        <p className="text-sm">
          © 2025 Comisión Federal de Electricidad | Todos los derechos
          reservados
        </p>
      </footer>
    </main>
  );
}
