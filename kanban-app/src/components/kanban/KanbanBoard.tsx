"use client";

import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { closestCorners } from "@dnd-kit/core";
import { useBoard } from "@/hooks/usePersistentBoard";
import type { KanbanTask } from "@/lib/kanbanTypes";
import { KanbanColumnView } from "./KanbanColumn";
import { TaskCard } from "./TaskCard";
import { BoardToolbar } from "./Toolbar";

export function KanbanBoard() {
  const { boardState, moveTask } = useBoard();
  const [activeTask, setActiveTask] = useState<KanbanTask | null>(null);
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<
    "all" | "low" | "medium" | "high"
  >("all");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );

  const columnsWithTasks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return boardState.columns.map((column) => {
      const columnTasks = boardState.tasks
        .filter((task) => task.status === column.status)
        .filter((task) => {
          if (priorityFilter !== "all" && task.priority !== priorityFilter) {
            return false;
          }
          if (!normalizedSearch) return true;
          const haystack = [
            task.title,
            task.description,
            task.assignee ?? "",
            task.tags.join(" "),
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(normalizedSearch);
        })
        .sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
        );

      return {
        ...column,
        tasks: columnTasks,
      };
    });
  }, [boardState.columns, boardState.tasks, priorityFilter, search]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;
    const taskId = active.id.toString();
    const overId = over.id.toString();
    if (taskId === overId) return;

    const targetColumn =
      boardState.columns.find((column) => column.status === overId) ?? null;
    const targetTask =
      boardState.tasks.find((task) => task.id === overId) ?? null;

    if (targetColumn) {
      moveTask(taskId, targetColumn.status);
      return;
    }
    if (targetTask) {
      moveTask(taskId, targetTask.status);
    }
  };

  return (
    <div className="flex h-full flex-col gap-6">
      <BoardToolbar
        search={search}
        onSearchChange={setSearch}
        priority={priorityFilter}
        onPriorityChange={setPriorityFilter}
      />

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={(event) => {
          const taskId = event.active.id.toString();
          const sourceTask = boardState.tasks.find(
            (task) => task.id === taskId,
          );
          setActiveTask(sourceTask ?? null);
        }}
        onDragCancel={() => setActiveTask(null)}
        onDragEnd={handleDragEnd}
      >
        <div className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {columnsWithTasks.map((column) => (
            <SortableContext
              key={column.id}
              items={column.tasks.map((task) => task.id)}
              strategy={verticalListSortingStrategy}
            >
              <KanbanColumnView column={column} />
            </SortableContext>
          ))}
        </div>

        {typeof document !== "undefined"
          ? createPortal(
              <DragOverlay dropAnimation={null}>
                {activeTask ? (
                  <TaskCard task={activeTask} isDragging highlight />
                ) : null}
              </DragOverlay>,
              document.body,
            )
          : null}
      </DndContext>
    </div>
  );
}
