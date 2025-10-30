import React, { useEffect, useState } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2>Loading products...</h2>;

  return (
    <div style={{ padding: "30px" }}>
      <h1>Products List</h1>
      {products.length === 0 ? (
        <p>No products found in database.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginTop: "20px"
          }}
        >
          {products.map((p) => (
            <div
              key={p._id}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                borderRadius: "10px",
                textAlign: "center"
              }}
            >
              <img
                src={p.image}
                alt={p.procuct_name}
                style={{ width: "100%", borderRadius: "8px" }}
              />
              <h3>{p.procuct_name}</h3>
              <p>{p.description}</p>
              <strong>${p.price}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;
