// import First from './First.js'
// import Second from './Second.js'
// import Parent from './Parent.js'
// import heading from "../ATOMS/heading";
// function App(){
//   return(
//     <>
//     <heading/>
//     <First/>
//     <Second/>
//     <Parent/>
//     </>
//   );
// }
// import Counter from "./indere.js";

// function App() {
//   return (
//     <>
//       <Counter />
//     </>
//   );
// }

// export default App;
// export default App;
// const fruits=["Apple","Banana","Orange"];
// function App(){
//   return(
//     <div>
//       {fruits.map((fruit)=>(
//         <p key={fruit}>{fruit}</p>
//       ))}
//     </div>
//   )
// }
// export default App;
// import HomePage
// from "./pages/HomePage";

// function App() {

//     return <HomePage />;
// }

// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pagesss/Home";
import Books from "./pagesss/Books";
import Authors from "./pagesss/Authors";
import About from "./pagesss/About";
import NotFound from "./pagesss/NotFound";

import AtomicHabits from "./pagesss/booksss/AtomicHabits";
import Alchemist from "./pagesss/booksss/Alchemist";
import RichDadPoorDad from "./pagesss/booksss/RichDadPoorDad";
import Ikigai from "./pagesss/booksss/Ikigai";
import DeepWork from "./pagesss/booksss/DeepWork";
import PsychologyMoney from "./pagesss/booksss/PsychologyMoney";

import JamesClear from "./pagesss/authors/JamesClear";
import PauloCoelho from "./pagesss/authors/PauloCoelho";
import RobertKiyosaki from "./pagesss/authors/RobertKiyosaki";
import HectorGarcia from "./pagesss/authors/HectorGarcia";
import CalNewport from "./pagesss/authors/CalNewport";
import MorganHousel from "./pagesss/authors/MorganHousel";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/books" element={<Books />} />
        <Route path="/books/atomic-habits" element={<AtomicHabits />} />
        <Route path="/books/alchemist" element={<Alchemist />} />
        <Route path="/books/rich-dad-poor-dad" element={<RichDadPoorDad />} />
        <Route path="/books/ikigai" element={<Ikigai />} />
        <Route path="/books/deep-work" element={<DeepWork />} />
        <Route path="/books/psychology-money" element={<PsychologyMoney />} />

        <Route path="/authors" element={<Authors />} />
        <Route path="/authors/james-clear" element={<JamesClear />} />
        <Route path="/authors/paulo-coelho" element={<PauloCoelho />} />
        <Route path="/authors/robert-kiyosaki" element={<RobertKiyosaki />} />
        <Route path="/authors/hector-garcia" element={<HectorGarcia />} />
        <Route path="/authors/cal-newport" element={<CalNewport />} />
        <Route path="/authors/morgan-housel" element={<MorganHousel />} />

        <Route path="/about" element={<About />} />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;