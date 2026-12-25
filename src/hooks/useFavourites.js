import { useEffect, useState } from 'react';
import { readFavourites, writeFavourites } from '../utils/favouriteStorage.js';

export function useFavourites() {
  const [favourites, setFavourites] = useState(() => readFavourites());
  useEffect(() => {
    writeFavourites(favourites);
  }, [favourites]);
  function toggleFavourite(repo) {
    setFavourites(previous => previous.some(item => item.id === repo.id)
      ? previous.filter(item => item.id !== repo.id)
      : [repo, ...previous]);
  }
  return { favourites, toggleFavourite };
}
