import { Link, useFetchers } from "react-router";

export default function NavBar() {
  const fetchers = useFetchers()
  const loading = fetchers.length > 0

  return (
    <nav className="layout">
      <ul className="flex justify-start gap-5 items-center">
        <li>
          <Link to={"/"}>
            Home
          </Link>
        </li>
        <li>
          <Link to={"/genex"}>
            Genex
          </Link>
        </li>
        <li>
          <Link to={"/bioPetrol"}>
            BioPetrol
          </Link>
        </li>
        <li>
          {loading && "Cargando..."}
        </li>
      </ul>
    </nav>
  )
}