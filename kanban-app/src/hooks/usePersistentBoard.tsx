"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DEFAULT_BOARD_STATE } from "@/lib/defaultBoard";
import type {
  KanbanBoardState,
  KanbanTask,
  CreateTaskInput,
  UpdateTaskInput,
} from "@/lib/kanbanTypes";
import { nanoid } from "@/lib/nanoid";

const STORAGE_KEY = "kanban-board-state";

const cloneBoardState = (state: KanbanBoardState): KanbanBoardState =>
  JSON.parse(JSON.stringify(state)) as KanbanBoardState;

const serialize = (state: KanbanBoardState) => JSON.stringify(state);
const deserialize = (value: string | null): KanbanBoardState | null => {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as KanbanBoardState;
    if (!parsed.columns || !parsed.tasks) return null;
    return parsed;
  } catch (error) {
    console.error("Failed to parse board state from storage", error);
    return null;
  }
};

function usePersistentBoardInternal() {
  const [boardState, setBoardState] = useState<KanbanBoardState>(() => {
    if (typeof window === "undefined") {
      return cloneBoardState(DEFAULT_BOARD_STATE);
    }
    const cached = deserialize(window.localStorage.getItem(STORAGE_KEY));
    if (cached) {
      return {
        columns: cached.columns.sort((a, b) => a.order - b.order),
        tasks: cached.tasks,
      };
    }
    return cloneBoardState(DEFAULT_BOARD_STATE);
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, serialize(boardState));
  }, [boardState]);

  const updateState = useCallback(
    (updater: (state: KanbanBoardState) => KanbanBoardState) => {
      setBoardState((prev) => {
        const nextState = updater(prev);
        return {
          columns: nextState.columns.sort((a, b) => a.order - b.order),
          tasks: nextState.tasks,
        };
      });
    },
    [],
  );

  const addTask = useCallback(
    (status: KanbanTask["status"], input: CreateTaskInput) => {
      updateState((prev) => {
        const now = new Date().toISOString();
        const newTask: KanbanTask = {
          id: nanoid(),
          status,
          createdAt: now,
          updatedAt: now,
          title: input.title,
          description: input.description,
          priority: input.priority,
          tags: input.tags.map((tag) => tag.trim()).filter(Boolean),
          assignee: input.assignee?.trim() || undefined,
          dueDate: input.dueDate?.trim() || undefined,
        };

        return {
          ...prev,
          tasks: [...prev.tasks, newTask],
        };
      });
    },
    [updateState],
  );

  const updateTask = useCallback(
    (taskId: string, patch: UpdateTaskInput) => {
      updateState((prev) => {
        const now = new Date().toISOString();
        return {
          ...prev,
          tasks: prev.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  ...patch,
                  tags: patch.tags
                    ? patch.tags.map((tag) => tag.trim()).filter(Boolean)
                    : task.tags,
                  assignee:
                    patch.assignee !== undefined
                      ? patch.assignee.trim() || undefined
                      : task.assignee,
                  dueDate:
                    patch.dueDate !== undefined
                      ? patch.dueDate.trim() || undefined
                      : task.dueDate,
                  updatedAt: now,
                }
              : task,
          ),
        };
      });
    },
    [updateState],
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      updateState((prev) => ({
        ...prev,
        tasks: prev.tasks.filter((task) => task.id !== taskId),
      }));
    },
    [updateState],
  );

  const moveTask = useCallback(
    (taskId: string, status: KanbanTask["status"]) => {
      updateTask(taskId, { status });
    },
    [updateTask],
  );

  const resetBoard = useCallback(() => {
    setBoardState(cloneBoardState(DEFAULT_BOARD_STATE));
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const value = useMemo(
    () => ({
      boardState,
      addTask,
      updateTask,
      deleteTask,
      moveTask,
      resetBoard,
    }),
    [boardState, addTask, deleteTask, moveTask, resetBoard, updateTask],
  );

  return value;
}

type BoardContextValue = ReturnType<typeof usePersistentBoardInternal>;

const BoardContext = createContext<BoardContextValue | null>(null);

export function KanbanBoardProvider({ children }: { children: ReactNode }) {
  const value = usePersistentBoardInternal();
  return (
    <BoardContext.Provider value={value}>{children}</BoardContext.Provider>
  );
}

export function useBoard() {
  const context = useContext(BoardContext);
  if (!context) {
    throw new Error("useBoard must be used within a KanbanBoardProvider");
  }
  return context;
}
