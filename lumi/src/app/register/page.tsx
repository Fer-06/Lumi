"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { registerUser } from "@/services/auth.service";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await registerUser(name, email, password);
      router.push("/");
    } catch {
      setError("No pudimos crear tu cuenta. Intenta nuevamente.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <Card className="w-full max-w-sm">
        <p className="font-display text-2xl text-lavender-600 mb-1">Bienvenida a Lumi ✨</p>
        <p className="text-sm text-gray-400 mb-5">Crea tu cuenta para empezar</p>
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <Input placeholder="Tu nombre" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input type="email" placeholder="Correo" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
          {error && <p className="text-xs text-blush-500">{error}</p>}
          <Button type="submit">Crear cuenta</Button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-400">
          ¿Ya tienes cuenta? <Link href="/login" className="text-lavender-500 font-medium">Inicia sesión</Link>
        </p>
      </Card>
    </div>
  );
}
