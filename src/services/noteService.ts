import axios from 'axios';
import type { Note, NoteTag } from '../types/note';

axios.defaults.baseURL = 'https://notehub-public.goit.study/api';
axios.defaults.headers.common['Authorization'] =
  `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`;

interface ApiResponse {
  notes: Note[];
  totalPages: number;
}

export const fetchNotes = async (searchQuery: string, pageNum: number) => {
  const { data } = await axios.get<ApiResponse>('/notes', {
    params: {
      search: searchQuery,
      page: pageNum,
      perPage: 12,
    },
  });
  return data;
};

export const createNote = async (
  noteTitle: string,
  noteContent: string,
  noteTag: NoteTag
) => {
  const { data } = await axios.post<Note>('/notes', {
    title: noteTitle,
    content: noteContent,
    tag: noteTag,
  });
  return data;
};

export const deleteNote = async (noteId: string) => {
  const { data } = await axios.delete<Note>(`/notes/${noteId}`);
  return data;
};
