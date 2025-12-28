import { ReactNode } from 'react';

const layout = ({ children }: { children: ReactNode }) => {
  return <div className="text-light-500">Navbar{children}</div>;
};

export default layout;
