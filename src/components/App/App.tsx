import { useEffect, useState } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { toast, Toaster } from 'react-hot-toast';

import css from './App.module.css';
import { fetchNotes } from '../../services/noteService';

import NoteList from '../NoteList/NoteList';
import ErrorMessage from '../ErrorMesage/ErrorMessage';
import Modal from '../Modal/Modal';
import NoteForm from '../NoteForm/NoteForm';
import Pagination from '../Pagination/Pagination';
import SearchBox from '../SearchBox/SearchBox';
import { useDebouncedCallback } from 'use-debounce';
import Loader from '../../Loader/Loader';

function App() {
  const [currentPageIndex, setCurrentPageIndex] = useState(1);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [showFormDialog, setShowFormDialog] = useState(false);

  const { data, isError, isSuccess, isPending } = useQuery({
    queryKey: ['notes', searchTerm, currentPageIndex],
    queryFn: () => fetchNotes(searchTerm, currentPageIndex),
    placeholderData: keepPreviousData,
  });

  const itemsData = data?.notes ?? [];
  const pagesCount = data?.totalPages ?? 0;

  useEffect(() => {
    if (isSuccess && itemsData.length === 0) {
      toast.error('No notes found for your request.');
    }
  }, [isSuccess, itemsData.length]);

  const handleCloseDialog = () => {
    setShowFormDialog(false);
  };

  const debouncedSearch = useDebouncedCallback(searchValue => {
    setSearchTerm(searchValue);
    setCurrentPageIndex(1);
  }, 1000);

  const onSearchChange = (searchValue: string) => {
    debouncedSearch(searchValue);
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox value={searchTerm} onSearch={onSearchChange} />

        {isSuccess && pagesCount > 1 && (
          <Pagination totalPages={pagesCount} page={currentPageIndex} setPage={setCurrentPageIndex} />
        )}

        <button className={css.button} onClick={() => setShowFormDialog(true)}>
          Create note +
        </button>
      </header>
      <Toaster />
      {isPending && <Loader />}
      {isError ? <ErrorMessage /> : <NoteList notes={itemsData} />}
      {showFormDialog && (
        <Modal onClose={handleCloseDialog}>
          <NoteForm onClose={handleCloseDialog} />
        </Modal>
      )}
    </div>
  );
}

export default App;
