import Hero from "../../Components/Layout/Hero";
import FeaturedCollection from "../../Components/Products/FeaturedCollection";
import FeaturesSection from "../../Components/Products/FeaturesSection";
import GenderCollection from "../../Components/Products/GenderCollection";
import NewArrivals from "../../Components/Products/NewArrivals";
import ProductDetails from "../../Components/Products/ProductDetails";
import ProductGrid from "../../Components/Products/ProductGrid";

const placeholdderProducts = [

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

const Home = () => {
  return (
  <div>
      <Hero/>
    <GenderCollection/>
    <NewArrivals/>

{/*  best seller */}
<h2 className="text-3xl text-center font-bold mb-4">
  Best Sellers
</h2>
<ProductDetails/>

<div className="container mx-auto"> 
  <h2 className="text-3xl text-center font-bold mb-4 capitalize">
    tob wear for women
  </h2>
  <ProductGrid products={placeholdderProducts}/>
</div>

<FeaturedCollection/>

<FeaturesSection/>

  </div>
  )
};

export default Home;