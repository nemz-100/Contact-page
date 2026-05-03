
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Contact from "./pages/Contact";
import Main from "./pages/Main";

function App() {
  return (
    <>
      
      <BrowserRouter>
        <Routes>
          <Route path="/"   element={<Main />}/>
          <Route path="/contact"   element={<Contact />}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
