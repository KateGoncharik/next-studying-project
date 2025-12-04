import Link from 'next/link';

const Users = () => {
  return (
    <div>
      <ul>
        <li>
          <Link href="/dashboard/users/1">1</Link>
        </li>
        <li>
          <Link href="/dashboard/users/2">2</Link>
        </li>
        <li>
          <Link href="/dashboard/users/3">3</Link>
        </li>
        <li>
          <Link href="/dashboard/users/4">4</Link>
        </li>
      </ul>
    </div>
  );
};

export default Users;
