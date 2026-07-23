import { Link } from "react-router-dom";

function Books() {

  return (

    <div>

      <h1>Books</h1>

      <ul>

        <li><Link to="/booksss/atomic-habits">Atomic Habits</Link></li>

        <li><Link to="/booksss/the-alchemist">The Alchemist</Link></li>

        <li><Link to="/booksss/rich-dad-poor-dad">Rich Dad Poor Dad</Link></li>

        <li><Link to="/booksss/ikigai">Ikigai</Link></li>

        <li><Link to="/booksss/deep-work">Deep Work</Link></li>

        <li><Link to="/booksss/psychology-of-money">The Psychology of Money</Link></li>

      </ul>

      <Link to="/">Home</Link>

    </div>

  );
}

export default Books;