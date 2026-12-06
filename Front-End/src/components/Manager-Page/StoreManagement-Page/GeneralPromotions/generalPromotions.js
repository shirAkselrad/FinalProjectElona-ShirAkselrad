export const emptyPromotion = {
  name: "",
  discount_percentage: "",
  min_order_price: "",
  start_date: "",
  end_date: "",
};

//capitalizing the first letter of each word
export const formatPromotionName = (name) => {
  return name.replace(
    /\S+/g,
    (word) => word.charAt(0).toUpperCase() + word.slice(1),
  );
};

export const validatePromotion = (promotion, promotions = []) => {
  const errors = {};

  //empty promotion name
  if (!promotion.name.trim()) errors.name = "Promotion name is required.";
  //too much long promotion name
  else if (promotion.name.trim().length > 100)
    errors.name = "Maximum 100 characters.";

  const discount = Number(promotion.discount_percentage);

  //invalid discount_percentage
  if (
    promotion.discount_percentage === "" ||
    !Number.isInteger(discount) ||
    discount < 1 ||
    discount > 100
  )
    errors.discount_percentage = "Invalid discount value";

  const price = Number(promotion.min_order_price);

  //invalid min_order_price
  if (
    promotion.min_order_price === "" ||
    !Number.isFinite(price) ||
    price < 0 ||
    !/^\d+(\.\d{1,2})?$/.test(String(promotion.min_order_price))
  )
    errors.min_order_price = "Enter a valid price.";

  //promotion start date
  const startDate = new Date(promotion.start_date);

  //promotion end date
  const endDate = new Date(promotion.end_date);

  const now = new Date();

  //invalid start and end date
  if (!promotion.start_date || Number.isNaN(startDate.getTime()))
    errors.start_date = "Enter a valid start date.";
  else if (startDate < now)
    errors.start_date = "Start date cannot be in the past.";

  if (!promotion.end_date || Number.isNaN(endDate.getTime()))
    errors.end_date = "Enter a valid end date.";
  else if (endDate <= now) errors.end_date = "End date cannot be in the past.";
  else if (!errors.start_date && endDate <= startDate)
    errors.end_date = "End date must be after start date.";

  //checking overlapping promotions
  if (!errors.start_date && !errors.end_date) {
    const isOverlapping = promotions.some(
      (item) =>
        new Date(item.start_date) < endDate &&
        new Date(item.end_date) > startDate,
    );

    if (isOverlapping)
      errors.end_date = "The selected dates overlap another promotion.";
  }

  return errors;
};
