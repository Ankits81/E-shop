import { Link } from "react-router-dom";
import { HiOutlineUser, HiOutlineShoppingBag, HiBars3BottomRight } from "react-icons/hi2";
import SearchBar from "./SearchBar";
import CartDrawer from "../Layout/CartDrawer";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";

const Navbar = () => {

    const [drawerOpen, setDrawerOpen] = useState(false);

    const [navDrawerOpen, setNavDrawerOpen] = useState(false);

    const toggleNavDrawer = () => {
        setNavDrawerOpen(!navDrawerOpen);
    };

    const toggleCartDrawer = () => {
        setDrawerOpen(!drawerOpen);
    };


    return (
        <>
            <nav className="container mx-auto my-0 py-0 px-6 flex justify-between items-center">
                <div>
                    <Link to="/" className="text-2xl font-medium text-gray-700 hover:text-gray-600">
                        E-Shop
                    </Link>

                    {/* middle navbar icon */}

                </div>
                <div className="hidden md:flex space-x-6">
                    <Link to="/collections/all" className="text-gray-700 hover:text-black text-sm font-medium uppercase">Men</Link>
                    <Link to="#" className="text-gray-700 hover:text-black text-sm font-medium uppercase">Women</Link>
                    <Link to="#" className="text-gray-700 hover:text-black text-sm font-medium uppercase">Top Wear</Link>
                    <Link to="#" className="text-gray-700 hover:text-black text-sm font-medium uppercase">Bottom Wear</Link>
                </div>

                {/* right navbar icons */}


                <div className="flex items-center space-x-4">
                    <Link to="/admin" className="block bg-black text-white rounded text-sm px-2">Admin</Link>
                    <Link to="/profile"
                        className="text-gray-700 hover:text-gray-700">
                        <HiOutlineUser
                            className="h-6 w-6" />
                    </Link>
                    <button
                        onClick={toggleCartDrawer}
                        className="relative text-gray-700 hover:text-gray-700">
                        <HiOutlineShoppingBag
                            className="h-6 w-6 " />
                        <span
                            className=" absolute -top-1  bg-[#ea2e0e] text-white text-xs rounded-full px-2 py-0.5">
                            4
                        </span>

                    </button>

                    {/* search bar */}
                    <div className="overflow-hidden">
                        <SearchBar />
                    </div>


                    <button onClick={toggleNavDrawer} className="md:hidden">
                        <HiBars3BottomRight className="h-6 w-6 text-gray-700 " />
                    </button>
                </div>

            </nav>

            {/*cart drawer   */}
            <CartDrawer drawerOpen={drawerOpen} toggleCartDrawer={toggleCartDrawer} />

            {/* Mobile Navigation */}
            <div className={`fixed top-0 left-0 w-3/4 sm:w-1/2 md:w-1/3 h-full bg-white shadow-lg transform transition-transform duration-300 z-50 ${navDrawerOpen ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="flex justify-end p-4">
                    <button onClick={toggleNavDrawer}>
                        <IoMdClose className="h-6 w-6 text-gray-700" />
                    </button>



                </div>
                <div className="p-4">
                    <h2 className="text-xl font-semibold mb-4">Menu</h2>
                    <nav className="space-y-4">
                        <Link to="#" onClick={toggleNavDrawer} className="block text-gray-600 hover:text-black" >
                        Men
                        </Link>
                          <Link to="#" onClick={toggleNavDrawer} className="block text-gray-600 hover:text-black" >
                        Women
                        </Link>
                          <Link to="#" onClick={toggleNavDrawer} className="block text-gray-600 hover:text-black" >
                        Top Wear
                        </Link>
                          <Link to="#" onClick={toggleNavDrawer} className="block text-gray-600 hover:text-black" >
                        Bottom wear
                        </Link>

                    </nav>
                </div>
            </div>

        </>



    )
};
export default Navbar;