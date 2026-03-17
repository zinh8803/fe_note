"use client";

import * as React from "react";
import { Command, Inbox } from "lucide-react";

import { NavUser } from "@/components/nav-user";
import { Label } from "@/components/ui/label";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Switch } from "@/components/ui/switch";
import { useAuthStore } from "@/stores/useAuthStore";
import type { Note } from "@/types/note";

export function AppSidebar({
  notes,
  selectedNote,
  onSelectNote,
  ...props
}: {
  notes: Note[];
  selectedNote: Note | null;
  onSelectNote: (note: Note) => void;
} & React.ComponentProps<typeof Sidebar>) {
  const { setOpen } = useSidebar();
  const user = useAuthStore((state) => state.user);
  const profile = useAuthStore((state) => state.profile);

  React.useEffect(() => {
    if (!user) {
      profile();
    }
  }, [user, profile]);

  return (
    <Sidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
      {...props}>
      {/* Sidebar icon only */}
      <Sidebar
        collapsible="none"
        className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
                <a href="#">
                  <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                    <Command className="size-4" />
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium">Acme Inc</span>
                    <span className="truncate text-xs">Enterprise</span>
                  </div>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent className="px-1.5 md:px-0">
              <SidebarMenu>
                {notes.map((note) => (
                  <SidebarMenuItem key={note._id}>
                    <SidebarMenuButton
                      tooltip={{
                        children: note.title,
                        hidden: false,
                      }}
                      onClick={() => {
                        onSelectNote(note);
                        setOpen(true);
                      }}
                      isActive={selectedNote?._id === note._id}
                      className="px-2.5 md:px-2 truncate">
                      <Inbox className="mr-2" />
                      <span className="truncate">{note.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>{user && <NavUser user={user} />}</SidebarFooter>
      </Sidebar>
      {/* Sidebar chi tiết note */}
      <Sidebar collapsible="none" className="hidden flex-1 md:flex">
        <SidebarHeader className="gap-3.5 border-b p-4">
          <div className="flex w-full items-center justify-between">
            <div className="text-foreground text-base font-medium">
              {selectedNote?.title || "No note selected"}
            </div>
            <Label className="flex items-center gap-2 text-sm">
              <span>Unreads</span>
              <Switch className="shadow-none" />
            </Label>
          </div>
          <SidebarInput placeholder="Type to search..." />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup className="px-0">
            <SidebarGroupContent>
              {notes.map((note) => (
                <a
                  href="#"
                  key={note._id}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectNote(note);
                  }}
                  className={`hover:bg-sidebar-accent hover:text-sidebar-accent-foreground flex flex-col items-start gap-2 border-b p-4 text-sm leading-tight whitespace-nowrap last:border-b-0 ${
                    selectedNote?._id === note._id ? "bg-sidebar-accent" : ""
                  }`}>
                  <div className="flex w-full items-center gap-2">
                    <span>{note.title}</span>
                    <span className="ml-auto text-xs">
                      {note.updatedAt
                        ? new Date(note.updatedAt).toLocaleDateString()
                        : ""}
                    </span>
                  </div>
                  <span className="font-medium">{note.title}</span>
                  <span className="line-clamp-2 w-[260px] text-xs whitespace-break-spaces">
                    {note.content}
                  </span>
                </a>
              ))}
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </Sidebar>
  );
}
