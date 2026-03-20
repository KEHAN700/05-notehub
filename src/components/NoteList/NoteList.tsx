import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast, { Toaster } from 'react-hot-toast';

import css from './NoteList.module.css';
import type { Note } from '../../types/note';
import { deleteNote } from '../../services/noteService';

interface NoteListProps {
  notes: Note[];
}

export default function NoteList({ notes }: NoteListProps) {
  const cacheManager = useQueryClient();

  const removeItemMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      cacheManager.invalidateQueries({ queryKey: ['notes'] });
    },
    onError: () => {
      toast.error('Something went wrong, please try again...');
    },
  });

  return (
    <>
      <ul className={css.list}>
        {notes.map(item => {
          return (
            <li className={css.listItem} key={item.id}>
              <h2 className={css.title}>{item.title}</h2>
              <p className={css.content}>{item.content}</p>
              <div className={css.footer}>
                <span className={css.tag}>{item.tag}</span>
                <button
                  className={css.button}
                  type="button"
                  onClick={() => removeItemMutation.mutate(item.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <Toaster />
    </>
  );
}
