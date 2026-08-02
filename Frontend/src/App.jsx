import { Routes, Route } from "react-router-dom";
import "./Style/App.css"
import Navbar from "./Components/Navabar"
import List from "./Pages/List";
import AddTask from "./Pages/AddTask";
import AddTaskForm from "./Components/AddTaskForm";
import ListTask from "./Components/ListTask";
import UpdateTaskPage from "./Pages/UpdateTaskPage";
import LoginPage from "./Pages/LoginPage";
import SignupPage from "./Pages/SignupPage";
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {


  return (
    <>
      <Navbar />
      <Routes>



        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />




        <Route element={<ProtectedRoute />}>

          <Route path="/" element={<ListTask />} />

          <Route path="/add" element={<AddTask />} />

          <Route path="/update/:id" element={<UpdateTaskPage />} />

        </Route>

      </Routes>
      {/* <Routes>

        <Route path='/' element={<ListTask />} />
        <Route path='/add' element={<AddTask />} />
        <Route path="/update/:id" element={<UpdateTaskPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes> */}
    </>
  )
}

export default App
