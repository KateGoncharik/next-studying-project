const About = async () => {
  // server-side component, rendered only on server
  // server-side fetch
  const response = await fetch('https://jsonplaceholder.typicode.com/albums');
  if (!response.ok) {
    throw new Error('Error while fetching albums');
  }
  const albums = await response.json();
  console.log(albums);

  return albums.map(({ title, id }) => {
    return (
      <p key={id}>
        {title}
        <br />
      </p>
    );
  });
};

export default About;
