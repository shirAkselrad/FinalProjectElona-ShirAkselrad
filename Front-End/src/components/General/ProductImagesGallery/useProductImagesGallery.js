//useProductImagesGallery.js
//responsible for managing image navigation, image sources and zoom.

import { useState, useEffect, useMemo } from "react";

//manage the image zoom
function useImageZoom() {
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setZoomPosition({ x, y });
  }

  const startZoom = () => setIsZoomed(true);
  const stopZoom = () => setIsZoomed(false);

  return { isZoomed, zoomPosition, handleMouseMove, startZoom, stopZoom };
}

//manage the navigation between images
function useImageNavigation(imageCount, stopZoom) {
  const [currentImageIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentImageIndex >= imageCount)
      setCurrentIndex(Math.max(0, imageCount - 1));
  }, [imageCount, currentImageIndex]);

  function moveImage(direction) {
    if (!imageCount) return;
    stopZoom();
    setCurrentIndex((prev) => (prev + direction + imageCount) % imageCount);
  }

  return {
    currentImageIndex,
    handleNextImage: () => moveImage(1),
    handlePrevImage: () => moveImage(-1),
  };
}

//get the images displayed below the main image
function getPreviewImages(allImages, otherImgs, currentImageIndex, editable) {
  if (editable) return otherImgs;

  const orderedImages = [
    ...allImages.slice(currentImageIndex),
    ...allImages.slice(0, currentImageIndex),
  ];

  return orderedImages.slice(1);
}

//create and release the displayed image URL
function useDisplayedImageSrc(image) {
  const file = image?.file instanceof File ? image.file : null;
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }

    const src = URL.createObjectURL(file);
    setPreview({ file, src });

    return () => URL.revokeObjectURL(src);
  }, [file]);

  if (!file) return image?.path ?? null;

  return preview?.file === file ? preview.src : null;
}

//manage the product images gallery
function useProductImagesGallery(frontImg, otherImgs, editable) {
  const zoom = useImageZoom();
  const allImages = useMemo(
    () => [frontImg, ...otherImgs].filter(Boolean),
    [frontImg, otherImgs],
  );
  const navigation = useImageNavigation(allImages.length, zoom.stopZoom);
  const index = navigation.currentImageIndex;
  const displayedImage = allImages[index] ?? allImages[0];
  const frontImgSrc = useDisplayedImageSrc(displayedImage);

  const previewImages = useMemo(
    () => getPreviewImages(allImages, otherImgs, index, editable),
    [allImages, otherImgs, index, editable],
  );

  return {
    allImages,
    displayedImage,
    frontImgSrc,
    previewImages,
    ...zoom,
    ...navigation,
  };
}

export default useProductImagesGallery;
