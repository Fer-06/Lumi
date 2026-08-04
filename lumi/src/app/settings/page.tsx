"use client";

import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useAuthStore } from "@/store/useAuthStore";
import { saveUserProfile, logoutUser } from "@/services/auth.service";
import { useNotifications } from "@/hooks/useNotifications";
import { useState } from "react";

export default function SettingsPage() {
  const profile = useAuthStore((s) => s.profile);
  const { requestPermission } = useNotifications();
  const [name, setName] = useState(profile?.name ?? "");

  const save = async () => {
    if (!profile) return;
    await saveUserProfile(profile.uid, { name });
  };

  const enableNotifications = async () => {
    const token = await requestPermission();
    if (profile && token) {
      await saveUserProfile(profile.uid, { notificationsEnabled: true });
    }
  };

  return (
    <div className="px-5 lg:px-8">
      <Header />
      <Card className="max-w-md flex flex-col gap-3">
        <p className="font-display text-gray-700">Tu perfil</p>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Tu nombre" />
        <Button onClick={save}>Guardar cambios</Button>
        <hr className="border-lavender-100" />
        <Button variant="secondary" onClick={enableNotifications}>Activar notificaciones</Button>
        <Button variant="ghost" onClick={() => logoutUser()}>Cerrar sesión</Button>
      </Card>
    </div>
  );
}
