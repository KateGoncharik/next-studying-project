'use client';

import { useEffect, useState } from 'react';

const Hello = () => {
  const [res, setRes] = useState<null | Array<{ title: string; id: string }>>(
    null
  );
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/albums').then(async (res) => {
      const albums = await res.json();
      setRes(albums);
    });
  }, []);

  return (
    <>
      Meeyouw
      {res &&
        res.map((album) => {
          return <>{album.title}</>;
        })}
    </>
  );
};

export default Hello;
