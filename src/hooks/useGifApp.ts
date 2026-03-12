import { useRef, useState } from "react";
import type { Gif } from "../gifs/interfaces/gif.interface";
import { GetGifsByQuery } from "../gifs/actions/read/gif-by-query.action";

const useGifApp = () => {
  const [gifsArr, setGifsArr] = useState<Gif[]>([]);
  const [searches, setSearches] = useState<string[]>([]);
  const gifCache = useRef<Record<string, Gif[]>>({});

  const handlePreviousClick = async (prev: string) => {
    if (gifCache.current[prev]) {
      setGifsArr(gifCache.current[prev]);
      return;
    }
    const gifs = await GetGifsByQuery(prev);
    setGifsArr(gifs);
  };
  const handleSearch = async (query: string) => {
    query = query.trim().toLowerCase();
    if (query && !searches.includes(query)) {
      setSearches([query, ...searches].splice(0, 8));
      const gifsResponse = await GetGifsByQuery(query);
      setGifsArr(gifsResponse);
      gifCache.current[query] = gifsResponse;
    }
  };
  return {
    gifsArr,
    searches,
    handleSearch,
    handlePreviousClick,
  };
};

export default useGifApp;
