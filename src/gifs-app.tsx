import useGifApp from "./hooks/useGifApp";
import MyHeader from "./components/MyHeader";
import Searchbar from "./components/Searchbar";
import GifsList from "./gifs/components/GifsList";
import PreviousSearches from "./gifs/components/PreviousSearches";

const GifsApp = () => {
  const { gifsArr, handlePreviousClick, handleSearch, searches } = useGifApp();
  return (
    <>
      <MyHeader
        title="Buscador de gifs"
        description="Descubre y comparte el gif perfecto"
      />
      <Searchbar
        placeholder="Busca el gif que quieras..."
        onSearch={handleSearch}
      />
      <PreviousSearches
        previous={searches}
        onLabelClick={handlePreviousClick}
      />
      <GifsList gifs={gifsArr} />
    </>
  );
};

export default GifsApp;
