import StudentCard from "@/components/StudentCard";

const Students = () => {
  return (
    <>
      <h1>Students List</h1>

      <StudentCard
        id="1"
        name="Vansh"
      />

      <StudentCard
        id="2"
        name="Rahul"
      />
    </>
  );
};

export default Students;