import { Link } from "react-router-dom";

function AtomicHabits() {

  return (

    <div>

      <h1>Atomic Habits</h1>

      <h3>Author : James Clear</h3>

      <h3>Genre : Self Help</h3>

      <p>
      Atomic Habits teaches how tiny daily improvements create remarkable long-term results.
      </p>

      <Link to="/booksss">Back to Books</Link>

      <br /><br />

      <Link to="/booksss/the-alchemist">Next</Link>

    </div>

  );

}

export default AtomicHabits;