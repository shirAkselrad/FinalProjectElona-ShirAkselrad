//ProductImagesGallery.jsx
//responsible for displaying the product images gallery.
//supports image navigation, zoom and image editing.

import styles from "./productImagesGallery.module.css";
import ImagesPreviewList from "../ImagesPreviewList/ImagesPreviewList";
import ImageUploadBtn from "../ImageUploadBtn/ImageUploadBtn";
import ImageArrows from "../ImageArrows/ImageArrows";
import useProductImagesGallery from "./useProductImagesGallery.js";

function ProductImagesGallery({
  frontImg,
  otherImgs,
  onRemove,
  onReorder,
  onImagesChange,
  editable = false,
}) {
  const {
    allImages,
    displayedImage,
    frontImgSrc,
    previewImages,
    isZoomed,
    zoomPosition,
    handleMouseMove,
    startZoom,
    stopZoom,
    handleNextImage,
    handlePrevImage,
  } = useProductImagesGallery(frontImg, otherImgs, editable);

  return (
    <div className={styles.container}>
      {/*display the main image*/}
      <div className={styles.frontImgContainer}>
        <div
          className={styles.imageWrapper}
          onMouseEnter={startZoom}
          onMouseMove={handleMouseMove}
          onMouseLeave={stopZoom}
        >
          {displayedImage && frontImgSrc && (
            <img
              src={frontImgSrc}
              alt={displayedImage.file_name}
              className={styles.frontImg}
              style={{
                transform: isZoomed ? "scale(2)" : "scale(1)",
                transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
              }}
            />
          )}

          {allImages.length > 1 && (
            <ImageArrows onNext={handleNextImage} onPrev={handlePrevImage} />
          )}
        </div>
      </div>

      {/*display the additional images*/}
      <ImagesPreviewList
        images={previewImages}
        onRemove={onRemove}
        onReorder={onReorder}
        editable={editable}
      />

      {/*allow uploading images in editable mode*/}
      {editable && (
        <div className={styles.addImage}>
          <ImageUploadBtn
            text="+ADD IMAGE"
            multiple
            onChange={onImagesChange}
          />
        </div>
      )}
    </div>
  );
}

export default ProductImagesGallery;
