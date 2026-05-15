import React, { useState } from "react";
import { useEffect } from "react";

const Products = () => {
  const [productList, setProductList] = useState([]); //for product list
  const [loading, setLoading] = useState(false); //for loading 
  const [error, setError] = useState(null); //for error
 
  const fetchProducts = () => {
    setLoading(true); //when data start loading it's shows loading
    setError(null); // we dont want error so its null

    fetch("https://dummyjson.com/products") //fetching data from api 
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products"); //error display if data is not fetch 
        }
        return response.json(); 
      })
      .then((data) => {
        setProductList(data.products); //set data to set product list
        setLoading(false); //if data is fetched loading is stop
      })
      .catch((err) => {
        setError(err.message); //if any error accrued error msg will display
        setLoading(false); //error msg is display already loading is stop
      });
  };
//auto run
  useEffect(()=>{
    fetchProducts()
  },[])

  return (
    <div>
      <h2>Product List using useEffect</h2>

      <button onClick={fetchProducts}>Load products</button> {/* function is working when clicked on the button */}

      {/* loading state */}
      {loading && <p>Loading...</p>}

      {/* error state */}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* data display */}

        <ul>
          {productList.map((product) => (  //iterate all title or product element from api
            <li key={product.id}>{product.title}</li>
    
            // <li key={product.id}>{product.description}</li> 
          ))}
        </ul>
    
    </div>
  );
};

export default Products;