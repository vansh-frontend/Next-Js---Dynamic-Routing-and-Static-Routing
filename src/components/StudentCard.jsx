import Link from "next/link";

const StudentCard = ({ id, name }) => {
  return (
    <>
      <h3>{name}</h3>

      <Link href={`/students/${id}`}>
        View Profile
      </Link>

      <hr />
    </>
  );
};

export default StudentCard;