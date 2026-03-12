import { useEffect, useState, type KeyboardEvent } from "react";

interface Props {
  placeholder: string;
  onSearch: (query: string) => void;
}
const Searchbar = ({ placeholder, onSearch }: Props) => {
  const [inputValue, setInputValue] = useState("");

useEffect(() => {
    const time=setTimeout(()=>
        onSearch(inputValue),700)
  return () => {
    clearTimeout(time)
  }
}, [inputValue])



  const handleSearch = () => {
    onSearch(inputValue);
    setInputValue("");
  };

  const handleEnter = (e: KeyboardEvent<HTMLInputElement>) =>
    e.key === "Enter" && handleSearch();

  return (
    <div className="search-container">
      <input
        type="text"
        value={inputValue}
        onKeyDown={handleEnter}
        placeholder={placeholder}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
};

export default Searchbar;
