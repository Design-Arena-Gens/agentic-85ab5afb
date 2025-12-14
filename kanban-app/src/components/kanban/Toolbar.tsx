"use client";

import { useMemo } from "react";
import clsx from "clsx";
import { priorityOptions } from "./constants";
import { useBoard } from "@/hooks/usePersistentBoard";

interface BoardToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  priority: "all" | "low" | "medium" | "high";
  onPriorityChange: (value: "all" | "low" | "medium" | "high") => void;
}

export function BoardToolbar({
  search,
  onSearchChange,
  priority,
  onPriorityChange,
}: BoardToolbarProps) {
  const { boardState, resetBoard } = useBoard();
  const totals = useMemo(() => {
    const count = boardState.tasks.length;
    const perColumn = boardState.columns.reduce(
      (acc, column) => ({
        ...acc,
        [column.status]: boardState.tasks.filter(
          (task) => task.status === column.status,
        ).length,
      }),
      {} as Record<string, number>,
    );
    return { count, perColumn };
  }, [boardState.columns, boardState.tasks]);

  return (
    <header className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-zinc-900">
              Product Operations Board
            </h1>
            <p className="text-sm text-zinc-500">
              Keep work flowing by adding cards, dragging stages, and tracking
              priority at a glance.
            </p>
          </div>
          <button
            type="button"
            onClick={resetBoard}
            className="rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 transition hover:border-transparent hover:bg-zinc-900 hover:text-white"
          >
            Reset Board
          </button>
        </div>
        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <span>Total tasks: {totals.count}</span>
          <div className="hidden items-center gap-2 lg:flex">
            {boardState.columns.map((column) => (
              <span
                key={column.id}
                className="flex items-center gap-2 rounded-full border border-zinc-100 bg-zinc-50 px-3 py-1"
              >
                <span className="font-medium text-zinc-600">
                  {column.title}:
                </span>
                <span className="font-semibold text-zinc-800">
                  {totals.perColumn[column.status] ?? 0}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="flex flex-1 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-5 w-5 text-zinc-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 6.75 6.75a7.5 7.5 0 0 0 9.9 9.9Z"
            />
          </svg>
          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by title, tag, or assignee"
            className="w-full bg-transparent text-sm text-zinc-700 outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          {(["all", ...priorityOptions.map((option) => option.value)] as const).map(
            (value) => (
              <button
                key={value}
                type="button"
                onClick={() => onPriorityChange(value)}
                className={clsx(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  priority === value
                    ? "bg-zinc-900 text-white shadow"
                    : "border border-zinc-200 bg-white text-zinc-600 hover:border-transparent hover:bg-zinc-100",
                )}
              >
                {value === "all"
                  ? "All priority"
                  : priorityOptions.find((option) => option.value === value)
                      ?.label ?? value}
              </button>
            ),
          )}
        </div>
      </div>
    </header>
  );
}
