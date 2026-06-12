import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="w-100%">
      <div className="w-95% grid grid-cols-2 mx-auto bg-blue-100 p-5">
        <h1 className="font-bold text-xl">Fruits</h1>
        <div className="flex justify-end gap-10 mx-25 text-lg">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/footer">Footer</Link>
          <Link to="/products">Products</Link>
        </div>
      </div>
    </div>
    
  );
};

export default Navbar;
