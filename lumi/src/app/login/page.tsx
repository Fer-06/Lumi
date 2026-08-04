"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { loginUser } from "@/services/auth.service";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await loginUser(email, password);
      router.push("/");
    } catch {
      setError("No pudimos iniciar sesión. Revisa tus datos.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <Card className="w-full max-w-sm">
        <p className="font-display text-2xl text-lavender-600 mb-1">Hola de nuevo 🌸</p>
        <p className="text-sm text-gray-400 mb-5">Inicia sesión en Lumi</p>
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <Input type="email" placeholder="Correo" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="text-xs text-blush-500">{error}</p>}
          <Button type="submit">Iniciar sesión</Button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-400">
          ¿No tienes cuenta? <Link href="/register" className="text-lavender-500 font-medium">Regístrate</Link>
        </p>
      </Card>
    </div>
  );
}
