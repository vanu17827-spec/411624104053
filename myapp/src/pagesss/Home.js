import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Online Book Store</h1>

      <h3>Welcome to our bookstore!</h3>

      <Link to="/booksss">Books</Link>

      <br /><br />

      <Link to="/authors">Authors</Link>

      <br /><br />

      <Link to="/about">About</Link>

    </div>
  );
}

export default Home;