"use client";

import { useDroppable } from "@dnd-kit/core";
import { useMemo, useState } from "react";
import clsx from "clsx";
import type { ColumnWithTasks } from "@/lib/kanbanTypes";
import { TaskCard } from "./TaskCard";
import { TaskComposer } from "./TaskComposer";
import { useBoard } from "@/hooks/usePersistentBoard";

interface KanbanColumnProps {
  column: ColumnWithTasks;
}

const columnAccent: Record<string, string> = {
  backlog: "from-sky-500/20 to-sky-500/0",
  "in-progress": "from-yellow-500/20 to-yellow-500/0",
  review: "from-purple-500/20 to-purple-500/0",
  done: "from-emerald-500/20 to-emerald-500/0",
};

export function KanbanColumnView({ column }: KanbanColumnProps) {
  const { deleteTask } = useBoard();
  const { isOver, setNodeRef } = useDroppable({
    id: column.status,
  });
  const [showComposer, setShowComposer] = useState(false);

  const accent = useMemo(
    () => columnAccent[column.status] ?? "from-slate-500/20 to-slate-500/0",
    [column.status],
  );

  return (
    <div
      ref={setNodeRef}
      className={clsx(
        "flex h-full flex-col gap-4 rounded-xl border border-zinc-200 px-3 py-4 transition-all",
        isOver ? "border-zinc-400 bg-zinc-50" : "bg-white",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold uppercase tracking-wide text-zinc-600">
              {column.title}
            </span>
            <span className="flex h-5 min-w-[1.75rem] items-center justify-center rounded-full bg-zinc-900 px-2 text-xs font-semibold text-white">
              {column.tasks.length}
            </span>
          </div>
          <div
            className={clsx(
              "mt-1 h-1 rounded-full bg-gradient-to-r",
              accent,
            )}
          />
        </div>
        <button
          type="button"
          onClick={() => setShowComposer((open) => !open)}
          className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 transition hover:border-transparent hover:bg-zinc-900 hover:text-white"
        >
          {showComposer ? "Close" : "Add"}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3">
        {column.tasks.length === 0 && !showComposer ? (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed border-zinc-200 bg-zinc-50/50 px-4 py-8 text-center text-sm text-zinc-500">
            Drop a card here or create a new one.
          </div>
        ) : null}

        {column.tasks.map((task) => (
          <TaskCard key={task.id} task={task} onDelete={deleteTask} />
        ))}
      </div>

      {showComposer ? (
        <TaskComposer
          columnId={column.status}
          onClose={() => setShowComposer(false)}
        />
      ) : null}
    </div>
  );
}
