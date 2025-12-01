import { useEffect, useRef } from "react";
import { FaFilter } from "react-icons/fa";
import FilterSidebar from "../FilterSidebar";
import React from "react";
import { useState } from "react";
import SortOptions from "../../Components/Products/SortOptions";
import ProductGrid from "../../Components/Products/ProductGrid";


const Collection = () =>{
    const[products, setProducts]=React.useState([]);
    const sidebarRef = useRef(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSidebar =() =>{
     setIsSidebarOpen(!isSidebarOpen);
    };

    const handleClickOutside = (e) => {
        // close sidebar if clicked outside
        if(sidebarRef.current && !sidebarRef.current.contains(e.target)){
            setIsSidebarOpen(false);
        }
    }

    useEffect(() =>{
        // Add event Listener for clcks
        document.addEventListener("mousedown", handleClickOutside);

        // clean event listener
        return () =>{
            document.removeEventListener("mousedown", handleClickOutside);
        }
    },[])
     

    useEffect(()=>{
        setTimeout(()=>{
            const fetchedProducts = [

   {
        _id: "1",
        name: "Stylish Jacket",
        price: 120,
        images: [{
            url: "https://picsum.photos/500/500?random=1",  }]
        
        },
         {
        _id: "2",
        name: "Stylish Jacket",
        price: 120,
        images: [{
            url: "https://picsum.photos/500/500?random=2",  }]
        
        },
         {
        _id: "3",
        name: "Stylish Jacket",
        price: 120,
        images: [{
            url: "https://picsum.photos/500/500?random=3",  }]
        
        },
         {
        _id: "4",
        name: "Stylish Jacket",
        price: 120,
        images: [{
            url: "https://picsum.photos/500/500?random=4",  }]
        
        },
         {
        _id: "5",
        name: "Stylish Jacket",
        price: 120,
        images: [{
            url: "https://picsum.photos/500/500?random=5",  }]
        
        },
         {
        _id: "6",
        name: "Stylish Jacket",
        price: 120,
        images: [{
            url: "https://picsum.photos/500/500?random=6",  }]
        
        },
         {
        _id: "7",
        name: "Stylish Jacket",
        price: 120,
        images: [{
            url: "https://picsum.photos/500/500?random=7",  }]
        
        },
         {
        _id: "8",
        name: "Stylish Jacket",
        price: 120,
        images: [{
            url: "https://picsum.photos/500/500?random=8",  }]
        
        },

];
setProducts(fetchedProducts);
        }, 1000);
    },[]);
    return <div className="flex flex-col lg:flex-row">
        {/* mobile filter button */}
        <button onClick={toggleSidebar} className="lg:hidden border p-2 flex justify-center items-center">
            <FaFilter className="mr-2"/> Filters
        </button>

        {/* Filter sidebar */}

        <div ref={sidebarRef} className={`${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 z-50 left-0 w-64 bg-white overflow-auto transition-transform duration-300 lg:static lg:translate-x-0`}>
            <FilterSidebar/>
        </div>
        <div className="flex-grow p-4">
            <h2 className="text-2xl uppercase mb-4">All Collection</h2>

            {/* sort options */}
            <SortOptions/>

            {/* Product Grid */}
            <ProductGrid products={products}/>
        </div>
    </div>   
}
export default Collection;