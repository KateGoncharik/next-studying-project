const UserPage = async (params: Promise<{ id: string }>) => {
  const { id } = await params;
  return <h1>User profile {id}</h1>;
};

export default UserPage;
