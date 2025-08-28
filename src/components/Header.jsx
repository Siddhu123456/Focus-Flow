import {Link} from 'react-router-dom'

const linkClass = "px-3 py-2 rounded hover:bg-gray-200 transition-colors duration-200 !text-black text-lg";

export default function Header(){
    return(
        <nav className="fixed top-0 left-0 w-full flex justify-between items-center bg-white shadow-md z-50 p-4">
            <div>
                <h1 className="text-xl font-bold text-sky-500 ml-15">FocusFlow</h1>
            </div>
            <ul className="flex gap-4 mr-40">
                <Link to="/" className={linkClass}>Home</Link>
                <Link to="/tasks" className={linkClass}>Tasks</Link>
            </ul>
        </nav>
    );
}