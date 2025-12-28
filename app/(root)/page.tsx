import Hello2 from '../components/helllo2';
import Hello from '../components/hello';

export default function Home() {
  console.log('component?');
  return (
    <>
      {' '}
      <h1 className="text-3xl font-bold text-red-500 mb-2">
        Стандартный Tailwind работает?
      </h1>
      <p className="text-blue-500 bg-gray-100 p-2 rounded">
        Если этот текст синий - Tailwind подключен
      </p>
      AA1A <Hello />
      <Hello2 />
    </>
  );
}
