const StudentDetails = async ({ params }) => {
  const { id } = await params;

  const students = [
    { id: "1", name: "Vansh" },
    { id: "2", name: "Rahul" },
  ];

  const student = students.find((s) => s.id === id);

  return (
    <>
      <h1>Student Details</h1>

      <p>ID: {student?.id}</p>
      <p>Name: {student?.name}</p>
    </>
  );
};

export default StudentDetails;