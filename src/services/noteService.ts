import type { Note } from "@/types/note";
import instance from "../lib/axios";

export const noteService = {
  getAllNotes: async (): Promise<Note[]> => {
    const response = await instance.get("/notes", {
      withCredentials: true,
    });
    return response.data.data;
  },
  createNote: async (title: string, content: string): Promise<Note> => {
    const response = await instance.post(
      "/notes",
      {
        title,
        content,
      },
      {
        withCredentials: true,
      }
    );
    return response.data.data;
  },
  updateNote: async (
    id: string,
    title: string,
    content: string
  ): Promise<Note> => {
    const response = await instance.put(
      `/notes/${id}`,
      {
        title,
        content,
      },
      {
        withCredentials: true,
      }
    );
    return response.data.data;
  },
  deleteNote: async (id: string): Promise<void> => {
    await instance.delete(`/notes/${id}`, {
      withCredentials: true,
    });
  },
  getNoteByToken: async (): Promise<Note> => {
    const response = await instance.get("/notes/me", {
      withCredentials: true,
    });
    return response.data.data;
  },
};
