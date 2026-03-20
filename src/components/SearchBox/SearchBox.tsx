import css from './SearchBox.module.css';

interface SearchBoxProps {
  value: string;
  onSearch: (value: string) => void;
}

export default function SearchBox({ value, onSearch }: SearchBoxProps) {
  const onInputChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(evt.target.value);
  };
  return (
    <input
      className={css.input}
      type="text"
      placeholder="Search notes"
      defaultValue={value}
      onChange={onInputChange}
    />
  );
}
