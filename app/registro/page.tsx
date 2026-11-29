"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import Navbar from "@/components/Navbar";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
  }>({});
  const [demoMessage, setDemoMessage] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { name?: string; email?: string; password?: string } = {};
    if (!name.trim()) nextErrors.name = "Ingresa tu nombre.";
    if (!email.trim()) {
      nextErrors.email = "Ingresa tu correo electrónico.";
    } else if (!email.includes("@")) {
      nextErrors.email = "Ingresa un correo electrónico válido.";
    }
    if (!password) {
      nextErrors.password = "Ingresa una contraseña.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setDemoMessage("");
      return;
    }

    setDemoMessage("Demostración completada. No se creó una cuenta ni se almacenaron datos.");
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main className="mx-auto flex max-w-md px-4 py-12 sm:px-6">
        <section className="w-full">
          <h1 className="text-2xl font-bold">Crear cuenta</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Registro demostrativo. No se guardarán contraseñas ni datos personales.
          </p>

          <form className="mt-6 space-y-4" onSubmit={submit} noValidate>
            <label className="block">
              <span className="text-sm font-semibold">Nombre</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-invalid={Boolean(errors.name)}
                className="mt-1.5 w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-neutral-900"
              />
              {errors.name && (
                <span className="mt-1 block text-sm text-red-600">{errors.name}</span>
              )}
            </label>

            <label className="block">
              <span className="text-sm font-semibold">Correo electrónico</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(errors.email)}
                className="mt-1.5 w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-neutral-900"
              />
              {errors.email && (
                <span className="mt-1 block text-sm text-red-600">{errors.email}</span>
              )}
            </label>

            <label className="block">
              <span className="text-sm font-semibold">Contraseña</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={Boolean(errors.password)}
                className="mt-1.5 w-full rounded-xl border border-neutral-300 px-4 py-3 outline-none focus:border-neutral-900"
              />
              {errors.password && (
                <span className="mt-1 block text-sm text-red-600">{errors.password}</span>
              )}
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#ff385c] px-5 py-3 font-bold text-white transition hover:bg-[#e61e50]"
            >
              Registrarse
            </button>
          </form>

          {demoMessage && (
            <p className="mt-4 rounded-xl bg-neutral-100 px-4 py-3 text-sm text-neutral-600" role="status">
              {demoMessage}
            </p>
          )}

          <p className="mt-6 text-sm text-neutral-600">
            ¿Ya tienes cuenta?{" "}
            <Link href="/login" className="font-semibold underline underline-offset-2">
              Iniciar sesión
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
