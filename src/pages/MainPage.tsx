import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { noteService } from "@/services/noteService";
import type { Note } from "@/types/note";
import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
export default function MainPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [creating, setCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [createError, setCreateError] = useState<string | null>(null);
  const handleCreateNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      setCreateError("Title and content are required");
      return;
    }
    setCreating(true);
    setCreateError(null);
    try {
      const note = await noteService.createNote(newTitle, newContent);
      setNotes((prev) => [note, ...prev]);
      setSelectedNote(note);
      setNewTitle("");
      setNewContent("");
    } catch (err) {
      setCreateError("Failed to create note");
    } finally {
      setCreating(false);
    }
  };

  useEffect(() => {
    noteService
      .getAllNotes()
      .then((data) => setNotes(data))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectNote = (note: Note) => {
    setSelectedNote(note);
  };

  return (
    <>
      <SidebarProvider
        style={
          {
            "--sidebar-width": "350px",
          } as React.CSSProperties
        }>
        <AppSidebar
          notes={notes}
          selectedNote={selectedNote}
          onSelectNote={handleSelectNote}
        />
        <SidebarInset>
          <header className="bg-background sticky top-0 flex shrink-0 items-center gap-2 border-b p-4">
            <SidebarTrigger className="-ml-1" />
            <Separator
              orientation="vertical"
              className="mr-2 data-[orientation=vertical]:h-4"
            />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">All Inboxes</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage>Inbox</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>
          <div className="flex flex-1 flex-col gap-4 p-4">
            <form
              onSubmit={handleCreateNote}
              className="flex gap-2 mb-4 items-end">
              <Input
                placeholder="Title"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="max-w-xs"
                disabled={creating}
              />
              <Input
                placeholder="Content"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className="flex-1"
                disabled={creating}
              />
              <Button type="submit" disabled={creating}>
                {creating ? "Creating..." : "Add Note"}
              </Button>
            </form>
            {createError && (
              <div className="text-red-500 text-sm mb-2">{createError}</div>
            )}
            <div className="flex-1 bg-background border rounded-lg p-4 min-h-[120px]">
              {loading ? (
                <div>Loading notes...</div>
              ) : !selectedNote ? (
                <div className="text-muted-foreground">
                  Select a note to view details
                </div>
              ) : (
                <>
                  <div className="text-lg font-bold mb-2">
                    {selectedNote.title}
                  </div>
                  <div className="whitespace-pre-line">
                    {selectedNote.content}
                  </div>
                  <div className="text-xs text-muted-foreground mt-4">
                    Created: {new Date(selectedNote.createdAt).toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Updated: {new Date(selectedNote.updatedAt).toLocaleString()}
                  </div>
                </>
              )}
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
