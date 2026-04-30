import { Link } from "react-router-dom";
import Nav from "./Nav";

export default function Header() {
  return (
    <header className="bg-blue-300 p-5">
    <div className=" max-w-360 mx-auto flex gap-5 justify-between">
        <div>
            <Link to={"/"}>Logo</Link>
        </div>
      <Nav />
    </div>
    </header >
  )
}
