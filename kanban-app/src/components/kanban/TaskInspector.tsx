"use client";

import { useMemo, useState } from "react";
import { format, formatDistanceToNow } from "date-fns";
import clsx from "clsx";
import type { KanbanTask } from "@/lib/kanbanTypes";
import { priorityOptions } from "./constants";
import { useBoard } from "@/hooks/usePersistentBoard";

interface TaskInspectorProps {
  task: KanbanTask;
  onClose: () => void;
}

export function TaskInspector({ task, onClose }: TaskInspectorProps) {
  const { boardState, updateTask, deleteTask } = useBoard();
  const [title, setTitle] = useState(() => task.title);
  const [description, setDescription] = useState(() => task.description);
  const [priority, setPriority] = useState(() => task.priority);
  const [assignee, setAssignee] = useState(() => task.assignee ?? "");
  const [tags, setTags] = useState(() => task.tags.join(", "));
  const [dueDate, setDueDate] = useState(() => task.dueDate ?? "");
  const [status, setStatus] = useState(() => task.status);
  const [saving, setSaving] = useState(false);

  const columnOptions = useMemo(
    () =>
      boardState.columns.map((column) => ({
        value: column.status,
        label: column.title,
      })),
    [boardState.columns],
  );

  const handleSave = async () => {
    setSaving(true);
    updateTask(task.id, {
      title: title.trim(),
      description: description.trim(),
      priority,
      assignee: assignee.trim(),
      tags: tags.split(","),
      dueDate,
      status,
    });
    setSaving(false);
    onClose();
  };

  const handleDelete = () => {
    deleteTask(task.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 backdrop-blur-sm sm:items-center">
      <div className="flex w-full max-w-lg flex-col gap-6 rounded-2xl bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900">
              {task.title}
            </h2>
            <p className="text-xs text-zinc-500">
              Updated{" "}
              {formatDistanceToNow(new Date(task.updatedAt), {
                addSuffix: true,
              })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-transparent p-2 text-zinc-400 transition hover:border-zinc-200 hover:text-zinc-600"
          >
            <span className="sr-only">Close</span>
            x
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-zinc-600">
              Title
            </label>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="rounded-md border border-zinc-200 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-zinc-600">
              Description
            </label>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="min-h-[120px] rounded-md border border-zinc-200 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-zinc-600">
                Status
              </label>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="rounded-md border border-zinc-200 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
              >
                {columnOptions.map((column) => (
                  <option key={column.value} value={column.value}>
                    {column.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-zinc-600">
                Priority
              </label>
              <select
                value={priority}
                onChange={(event) =>
                  setPriority(
                    event.target.value as (typeof priorityOptions)[number]["value"],
                  )
                }
                className="rounded-md border border-zinc-200 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
              >
                {priorityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-zinc-600">
                Assignee
              </label>
              <input
                value={assignee}
                onChange={(event) => setAssignee(event.target.value)}
                placeholder="@name"
                className="rounded-md border border-zinc-200 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-semibold text-zinc-600">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                className="rounded-md border border-zinc-200 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold text-zinc-600">Tags</label>
            <input
              value={tags}
              onChange={(event) => setTags(event.target.value)}
              placeholder="design, ux, sprint-1"
              className="rounded-md border border-zinc-200 px-3 py-2 text-sm focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
            />
          </div>

          <dl className="grid grid-cols-2 gap-4 rounded-lg border border-zinc-200 bg-zinc-50/60 p-4 text-xs text-zinc-500">
            <div>
              <dt className="font-semibold">Created</dt>
              <dd className="mt-1">
                {format(new Date(task.createdAt), "PPpp")}
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Updated</dt>
              <dd className="mt-1">
                {format(new Date(task.updatedAt), "PPpp")}
              </dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-md px-4 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
          >
            Delete Task
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-100"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className={clsx(
                "rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-500",
              )}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
