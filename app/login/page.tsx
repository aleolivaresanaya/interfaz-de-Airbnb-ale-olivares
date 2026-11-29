"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import Navbar from "@/components/Navbar";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [demoMessage, setDemoMessage] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      nextErrors.email = "Ingresa tu correo electrónico.";
    } else if (!email.includes("@")) {
      nextErrors.email = "Ingresa un correo electrónico válido.";
    }
    if (!password) {
      nextErrors.password = "Ingresa tu contraseña.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setDemoMessage("");
      return;
    }

    setDemoMessage("Demostración completada. No se creó una sesión ni se almacenó la contraseña.");
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Navbar />
      <main className="mx-auto flex max-w-md px-4 py-12 sm:px-6">
        <section className="w-full">
          <h1 className="text-2xl font-bold">Iniciar sesión</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Interfaz demostrativa. No se realizará una autenticación real.
          </p>

          <form className="mt-6 space-y-4" onSubmit={submit} noValidate>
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
              Iniciar sesión
            </button>
          </form>

          {demoMessage && (
            <p className="mt-4 rounded-xl bg-neutral-100 px-4 py-3 text-sm text-neutral-600" role="status">
              {demoMessage}
            </p>
          )}

          <p className="mt-6 text-sm text-neutral-600">
            ¿No tienes cuenta?{" "}
            <Link href="/registro" className="font-semibold underline underline-offset-2">
              Registrarse
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
