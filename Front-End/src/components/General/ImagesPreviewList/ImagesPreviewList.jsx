//ImagesPreviewList.jsx
//responsible for displaying the product images.
//allows removing and reordering images in editable mode.

import styles from "./imagesPreviewList.module.css";
import ImagePreview from "../ImagePreview/ImagePreview.jsx";
import useImagesPreviewList from "./useImagesPreviewList.js";

function ImagesPreviewList({ images, onRemove, onReorder, editable = false }) {
  const { getImageSrc, allowDrop, handleDragStart, handleDragEnd, handleDrop } =
    useImagesPreviewList(images, onReorder);

  return (
    <div className={styles.container}>
      {/*drop an image at the beginning of the list*/}
      {editable && (
        <div
          className={styles.startDropArea}
          onDragOver={allowDrop}
          onDrop={() => handleDrop(0)}
        />
      )}

      {/*display the product images*/}
      {images.map((image, index) => (
        <div
          key={index}
          draggable={editable}
          onDragStart={editable ? () => handleDragStart(index) : undefined}
          onDragEnd={editable ? handleDragEnd : undefined}
          onDragOver={editable ? allowDrop : undefined}
          onDrop={editable ? () => handleDrop(index) : undefined}
        >
          <ImagePreview
            src={getImageSrc(image)}
            name={image.file_name}
            onRemove={editable ? () => onRemove(index) : undefined}
          />
        </div>
      ))}

      {/*drop an image at the end of the list*/}
      {editable && (
        <div
          className={styles.endDropArea}
          onDragOver={allowDrop}
          onDrop={() => handleDrop(images.length - 1)}
        />
      )}
    </div>
  );
}

export default ImagesPreviewList;
