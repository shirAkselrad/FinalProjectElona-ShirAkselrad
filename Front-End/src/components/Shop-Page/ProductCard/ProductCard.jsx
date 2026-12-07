//ProductCard.jsx
//responsible for displaying the product card in the shop and management preview.
//displays product details, stock status and cart actions.

import styles from "./productCard.module.css";
import ProductImg from "../ProductImg/ProductImg.jsx";
import DescriptionProduct from "../DescriptionProduct/DescriptionProduct.jsx";
import ProductPrice from "../ProductPrice/ProductPrice.jsx";
import ProductColors from "./ProductColors/ProductColors.jsx";
import Plus from "../Plus/Plus.jsx";

//displaying the product card and its available actions
function ProductCard({
  product,
  image,
  editable = false,
  onImageClick,
  onViewDetails,
  onAddToCart,
  previewMode = false,
}) {
  //checking whether an active product is out of stock
  const isOutOfStock =
    product.status === "Active" && Number(product.quantity) <= 0;

  return (
    <div className={styles.productCard}>
      <div className={styles.imageContainer}>
        <ProductImg
          image={image}
          name={product.name}
          editable={editable}
          //selecting the image action according to the current mode
          onImageClick={
            previewMode
              ? () => {}
              : editable
                ? onImageClick
                : () => onViewDetails?.(product)
          }
        />

        {isOutOfStock && !editable && (
          <span className={styles.outOfStock}>OUT OF STOCK</span>
        )}
      </div>

      <div className={styles.content}>
        <DescriptionProduct category={product.category} name={product.name} />

        <ProductColors colors={product.colors} />

        <div className={styles.bottom}>
          <ProductPrice price={product.price} discount={product.discount} />

          <Plus
            //adding one unit of the product to the cart
            onClick={previewMode ? () => {} : () => onAddToCart?.(product, 1)}
            disabled={Number(product.quantity <= 0)}
          />
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
