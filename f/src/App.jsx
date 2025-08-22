import React, { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h2>Welcome</h2>
      {products.map((product)=>{
        return(
          <div>
            <h2>{product.title}</h2>
            <img src={product.image}/>
          </div>
        )
      })}
    </div>
  );
}

export default App;