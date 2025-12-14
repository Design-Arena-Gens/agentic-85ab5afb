"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import clsx from "clsx";
import { format, formatDistanceToNow } from "date-fns";
import type { KanbanTask } from "@/lib/kanbanTypes";
import { priorityCopy } from "./constants";
import { TaskInspector } from "./TaskInspector";
import { useState } from "react";

interface TaskCardProps {
  task: KanbanTask;
  isDragging?: boolean;
  highlight?: boolean;
  onDelete?: (taskId: string) => void;
}

export function TaskCard({
  task,
  isDragging = false,
  highlight = false,
  onDelete,
}: TaskCardProps) {
  const [showInspector, setShowInspector] = useState(false);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging: dragging } =
    useSortable({
      id: task.id,
      transition: {
        duration: 150,
        easing: "ease",
      },
    });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const draggingState = isDragging || dragging;

  return (
    <>
      <article
        ref={setNodeRef}
        style={style}
        className={clsx(
          "group flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition hover:border-zinc-300 hover:shadow-md",
          draggingState && "border-zinc-400 bg-zinc-50 opacity-80 shadow-lg",
          highlight && "ring-2 ring-zinc-900",
        )}
        {...attributes}
        {...listeners}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900">
              {task.title}
            </h3>
            <p className="mt-1 max-h-16 overflow-hidden text-ellipsis text-xs text-zinc-500">
              {task.description}
            </p>
          </div>
          <span
            className={clsx(
              "mt-0.5 inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold uppercase tracking-wide",
              priorityCopy[task.priority].badge,
            )}
          >
            {priorityCopy[task.priority].label}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          {task.assignee ? (
            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-700">
              @{task.assignee}
            </span>
          ) : null}
          {task.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-zinc-200 px-2 py-0.5 text-zinc-500"
            >
              #{tag}
            </span>
          ))}
          {task.dueDate ? (
            <span className="rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-sky-600">
              Due {format(new Date(task.dueDate), "MMM d")}
            </span>
          ) : null}
          <span className="ml-auto font-medium text-zinc-400">
            {formatDistanceToNow(new Date(task.updatedAt), { addSuffix: true })}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => setShowInspector(true)}
            className="rounded-full border border-transparent px-3 py-1 font-medium text-zinc-600 transition hover:border-zinc-200 hover:bg-zinc-50"
          >
            Inspect
          </button>
          {onDelete ? (
            <button
              type="button"
              onClick={() => onDelete(task.id)}
              className="rounded-full px-3 py-1 font-medium text-rose-600 transition hover:bg-rose-50"
            >
              Remove
            </button>
          ) : null}
        </div>
      </article>

      {showInspector ? (
        <TaskInspector task={task} onClose={() => setShowInspector(false)} />
      ) : null}
    </>
  );
}
