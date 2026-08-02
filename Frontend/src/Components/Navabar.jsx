import { Link } from 'react-router-dom'
import "../Style/Navbar.css"

function Navbar() {
    return (

        <>
            <nav className="navbar">
                <h1 className="logo">Task Manager</h1>

                <ul className="Route">

                    <li><Link to="/">List</Link></li>
                    <li><Link to="/add">Add Task</Link></li>

                </ul>




            </nav>
        </>
    );
}

export default Navbar;