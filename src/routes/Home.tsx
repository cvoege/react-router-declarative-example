import { Link } from "react-router";

export default function Home() {
  return (
    <>
      <p>
        <Link to="/posts">Log In</Link>
      </p>
      <p>
        <Link to="/badroute">Broken Route Because No Type Safe</Link>
      </p>
    </>
  );
}
