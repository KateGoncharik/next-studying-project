'use client';

import { useEffect, useState } from 'react';
import { API_PATH } from '../constants';

const Hello2 = () => {
  const [res, setRes] = useState<null | string>(null);
  useEffect(() => {
    fetch(API_PATH).then(async (res) => {
      const data = await res.json();
      setRes(data);
    });
  }, []);

  return (
    <>
      Meeyouw
      {res && res.message}
    </>
  );
};

export default Hello2;
