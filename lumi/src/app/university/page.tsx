"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useSyncCourses } from "@/hooks/useSyncData";
import { createCourse } from "@/services/courses.service";
import { useAuthStore } from "@/store/useAuthStore";

const palette = ["#A98AFA", "#F76BA0", "#63D69B", "#8FCCFF", "#FFE585"];

export default function UniversityPage() {
  const profile = useAuthStore((s) => s.profile);
  const courses = useSyncCourses();
  const [name, setName] = useState("");
  const [professor, setProfessor] = useState("");

  const addCourse = async () => {
    if (!profile || !name.trim()) return;
    await createCourse({
      userId: profile.uid,
      name,
      professor,
      color: palette[courses.length % palette.length],
      materials: [],
      links: [],
    });
    setName("");
    setProfessor("");
  };

  return (
    <div className="px-5 lg:px-8">
      <Header />
      <Card className="mb-4 flex flex-col gap-3 sm:flex-row">
        <Input placeholder="Nombre del curso" value={name} onChange={(e) => setName(e.target.value)} />
        <Input placeholder="Profesor (opcional)" value={professor} onChange={(e) => setProfessor(e.target.value)} />
        <Button onClick={addCourse}>Agregar curso</Button>
      </Card>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.id} className="border-l-4" style={{ borderLeftColor: course.color }}>
            <p className="font-display text-gray-700">{course.name}</p>
            {course.professor && <p className="text-sm text-gray-400">{course.professor}</p>}
          </Card>
        ))}
      </div>
    </div>
  );
}
