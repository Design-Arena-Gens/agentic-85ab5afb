"use client";

import { FormEvent, useState } from "react";
import { useBoard } from "@/hooks/usePersistentBoard";
import { priorityOptions } from "./constants";

interface TaskComposerProps {
  columnId: string;
  onClose: () => void;
}

export function TaskComposer({ columnId, onClose }: TaskComposerProps) {
  const { addTask } = useBoard();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] =
    useState<(typeof priorityOptions)[number]["value"]>("medium");
  const [assignee, setAssignee] = useState("");
  const [tags, setTags] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    addTask(columnId, {
      title: title.trim(),
      description: description.trim(),
      priority,
      assignee,
      tags: tags.split(","),
      dueDate,
    });
    setTitle("");
    setDescription("");
    setAssignee("");
    setTags("");
    setDueDate("");
    setPriority("medium");
    setSaving(false);
    onClose();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm"
    >
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold text-zinc-600" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="A clear task title"
          className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <label
          className="text-xs font-semibold text-zinc-600"
          htmlFor="description"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Add context, requirements, or acceptance criteria"
          className="min-h-[90px] rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-semibold text-zinc-600"
            htmlFor="priority"
          >
            Priority
          </label>
          <select
            id="priority"
            name="priority"
            value={priority}
            onChange={(event) =>
              setPriority(
                event.target.value as (typeof priorityOptions)[number]["value"],
              )
            }
            className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
          >
            {priorityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-semibold text-zinc-600"
            htmlFor="assignee"
          >
            Assignee
          </label>
          <input
            id="assignee"
            name="assignee"
            value={assignee}
            onChange={(event) => setAssignee(event.target.value)}
            placeholder="e.g. alex"
            className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-semibold text-zinc-600" htmlFor="tags">
            Tags
          </label>
          <input
            id="tags"
            name="tags"
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            placeholder="marketing, q1, research"
            className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
          />
          <p className="text-xs text-zinc-400">
            Separate tags with commas. They are trimmed automatically.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="text-xs font-semibold text-zinc-600"
            htmlFor="dueDate"
          >
            Due Date
          </label>
          <input
            id="dueDate"
            name="dueDate"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-md px-3 py-2 text-sm font-medium text-zinc-500 hover:bg-zinc-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving || !title.trim()}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          Save
        </button>
      </div>
    </form>
  );
}
