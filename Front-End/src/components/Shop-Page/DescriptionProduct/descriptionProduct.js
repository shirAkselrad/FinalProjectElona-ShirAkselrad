//descriptionProduct.js
//responsible for adjusting the product name font size.
//reduces the font size according to the available element width.

//adjusting the font size to fit the available width
export function adjustFontSize(element) {
  const maxSize = 24;
  const minSize = 14;

  let size = maxSize;
  element.style.fontSize = `${size}px`;

  while (element.scrollWidth > element.clientWidth && size > minSize) {
    size--;
    element.style.fontSize = `${size}px`;
  }
}
