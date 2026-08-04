"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { useSyncEvents, useSyncTasks } from "@/hooks/useSyncData";
import { useTasksStore } from "@/store/useTasksStore";

export default function CalendarPage() {
  useSyncTasks();
  const events = useSyncEvents();
  const tasks = useTasksStore((s) => s.tasks);

  const calendarEvents = [
    ...events.map((e) => ({ id: e.id, title: e.title, date: e.date, color: e.color })),
    ...tasks.map((t) => ({ id: t.id, title: `📌 ${t.title}`, date: t.date, color: t.color })),
  ];

  return (
    <div className="px-5 lg:px-8">
      <Header />
      <Card className="p-3 lg:p-5">
        <style>{`
          .fc { --fc-border-color: #EDE7FF; --fc-today-bg-color: #F5F3FF; font-family: var(--font-sans); }
          .fc .fc-toolbar-title { font-family: var(--font-display); color: #6B4FC4; font-size: 1.1rem; }
          .fc .fc-button { background: #A98AFA; border: none; }
          .fc .fc-button:hover { background: #8F6AF0; }
          .fc-daygrid-event { border-radius: 8px; border: none; padding: 1px 4px; }
        `}</style>
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          locale="es"
          headerToolbar={{ left: "prev,next today", center: "title", right: "dayGridMonth,timeGridWeek,timeGridDay" }}
          events={calendarEvents}
          editable
          height="auto"
        />
      </Card>
    </div>
  );
}
