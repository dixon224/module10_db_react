function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Ibrahima</h1>

      <div className="flex gap-6 text-lg">
        <a href="#" className="hover:text-gray-200">
          Home
        </a>
        <a href="#" className="hover:text-gray-200">
          Profile
        </a>
        <a href="#" className="hover:text-gray-200">
          Contact
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
