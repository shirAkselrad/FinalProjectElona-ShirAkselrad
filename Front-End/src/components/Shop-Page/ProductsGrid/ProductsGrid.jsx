//ProductsGrid.jsx
//responsible for displaying the products in a grid layout.
//matches each product with its front image and passes its available actions.

import styles from "./productsGrid.module.css";
import ProductCard from "../ProductCard/ProductCard.jsx";

//displaying the product cards and their front images
function ProductsGrid({ products, frontImgs, onViewDetails, onAddToCart }) {
  return (
    <div className={styles.productsGrid}>
      {products.map((product) => (
        <ProductCard
          key={product.product_id}
          product={product}
          image={frontImgs.find((img) => img.product_id === product.product_id)}
          onViewDetails={onViewDetails}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductsGrid;
