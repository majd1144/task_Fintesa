import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Dashboard from './pages/Dashboard'
import Details from './pages/Details'
function App() {

  return (
    <>
<Router>
  <Routes>
    <Route path="/" element={<Dashboard/>}/>
    <Route path="/transaction/:id" element={<Details/>}/>
  </Routes>
</Router>
    </>
  )
}

export default App
