import { KanbanBoard } from "@/components/kanban/KanbanBoard";
import { KanbanBoardProvider } from "@/hooks/usePersistentBoard";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 py-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-8">
        <KanbanBoardProvider>
          <KanbanBoard />
        </KanbanBoardProvider>
      </div>
    </div>
  );
}
