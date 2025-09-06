function Navbar() {
    return(
        <nav className="flex items-center justify-between px-6 py-4 bg-white shadow">
            <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">Appointment Booker</h1>
            <div className="flex items-center gap-6">
                <a href="#features" className="text-gray-700 hover:text-blue-600 transition">Features</a>
                <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition">Pricing</a>
                <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">Contact</a>
                <button className="px-4 py-2 rounded-2xl text-white bg-blue-600 hover:bg-blue-700 active:scale-[.98] transition">Book Now</button>
            </div>
        </nav>
    )
}

export default Navbar;