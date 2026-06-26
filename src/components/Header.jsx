import Link from "next/link";

const Header = () => {
  return (
    <>
      <nav>
        <Link href="/">Home</Link>
        {" | "}
        <Link href="/about">About</Link>
        {" | "}
        <Link href="/students">Students</Link>
      </nav>

      <hr />
    </>
  );
};

export default Header;