import {
  Button,
  Navbar,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
  TextInput,
} from "flowbite-react";
import { Link } from "react-router-dom";
import { AiOutlineSearch } from "react-icons/ai";
import { FaMoon } from "react-icons/fa";

export default function Header() {
  return (
    <Navbar>
      <Link to={"/"}>
        <img
          src="/logo.png"
          alt="logo"
          className="h-10 w-10 rounded-full object-cover"
        />
      </Link>
      <form className="hidden md:inline outline-none border-none">
        <TextInput
          size="30"
          type="text"
          id="search"
          placeholder="Search..."
          rightIcon={AiOutlineSearch}
        />
      </form>
      <Link to={"/search"} className="inline md:hidden">
        <Button pill color={"alternative"}>
          <AiOutlineSearch />
        </Button>
      </Link>
      <div className="flex gap-2 items-center md:order-1">
        <Button pill color={"light"}>
          <FaMoon />
        </Button>
        <Link to={"/sign-in"}>
          <Button className="bg-gradient-to-br from-green-400 to-blue-600 text-white hover:bg-gradient-to-bl focus:ring-green-200 dark:focus:ring-green-800">
            Sign In
          </Button>
        </Link>
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        <NavbarLink as={"div"}>
          <Link to={"/"}>Home</Link>
        </NavbarLink>
        <NavbarLink as={"div"}>
          <Link to={"/courses"}>Courses</Link>
        </NavbarLink>
        <NavbarLink as={"div"}>
          <Link to={"/upload"}>Upload</Link>
        </NavbarLink>
        <NavbarLink as={"div"}>
          <Link to={"/about"}>About</Link>
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}
