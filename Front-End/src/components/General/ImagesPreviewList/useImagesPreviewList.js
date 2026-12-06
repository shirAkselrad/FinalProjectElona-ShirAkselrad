//useImagesPreviewList.js
//responsible for managing image sources and image dragging.
//also releases unused image URLs.

import { useState, useEffect, useRef } from "react";

//create URLs for new image files
function createImageSources(images) {
  const sources = new Map();

  for (const image of images) {
    if (image.file instanceof File && !sources.has(image.file)) {
      sources.set(image.file, URL.createObjectURL(image.file));
    }
  }

  return sources;
}

//release the created image URLs
function revokeImageSources(sources) {
  for (const src of sources.values()) {
    URL.revokeObjectURL(src);
  }
}

//manage the image sources
function useImageSources(images) {
  const [sources, setSources] = useState(() => new Map());

  useEffect(() => {
    const newSources = createImageSources(images);
    setSources(newSources);

    return () => revokeImageSources(newSources);
  }, [images]);

  return sources;
}

//allow dropping an image
function allowDrop(e) {
  e.preventDefault();
}

//manage image dragging
function useImageDrag(onReorder) {
  const draggedIndex = useRef(null);

  function handleDragStart(index) {
    draggedIndex.current = index;
  }

  function handleDragEnd() {
    draggedIndex.current = null;
  }

  function handleDrop(index) {
    const fromIndex = draggedIndex.current;
    handleDragEnd();
    if (fromIndex === null || fromIndex === index) return;
    onReorder(fromIndex, index);
  }

  return { handleDragStart, handleDragEnd, handleDrop };
}

//manage the images preview list
function useImagesPreviewList(images, onReorder) {
  const sources = useImageSources(images);
  const dragActions = useImageDrag(onReorder);

  function getImageSrc(image) {
    if (image.file instanceof File) return sources.get(image.file);

    return image.path;
  }

  return { getImageSrc, allowDrop, ...dragActions };
}

export default useImagesPreviewList;
