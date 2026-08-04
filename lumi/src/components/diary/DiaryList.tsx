"use client";

import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";
import { DiaryEntry } from "@/types";
import { Card } from "@/components/ui/Card";

export function DiaryList({ entries }: { entries: DiaryEntry[] }) {
  if (entries.length === 0) {
    return <p className="text-sm text-gray-400 py-6 text-center">Aún no hay entradas. Escribe la primera 🌷</p>;
  }
  return (
    <div className="flex flex-col gap-3">
      {entries.map((entry) => (
        <Card key={entry.id}>
          <div className="flex items-center justify-between mb-1">
            <p className="font-display text-gray-700">{entry.emoji} {entry.title}</p>
            <span className="text-xs text-gray-400">
              {format(parseISO(entry.date), "d MMM yyyy", { locale: es })}
            </span>
          </div>
          <p className="text-sm text-gray-500 whitespace-pre-line">{entry.text}</p>
        </Card>
      ))}
    </div>
  );
}
