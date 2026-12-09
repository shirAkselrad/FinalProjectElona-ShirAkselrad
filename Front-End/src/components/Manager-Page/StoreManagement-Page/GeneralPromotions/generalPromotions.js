// generalPromotions.js
// Stores default promotion data and formatting helpers.
// Validates promotion details, dates, and scheduling conflicts.

// Default promotion values
export const emptyPromotion = {
  name: "",
  discount_percentage: "",
  min_order_price: "",
  start_date: "",
  end_date: "",
};

// Capitalize the first letter of each word
export const formatPromotionName = (name) => {
  return name.replace(
    /\S+/g,
    (word) => word.charAt(0).toUpperCase() + word.slice(1),
  );
};

// Validate promotion name
function validateName(name) {
  if (!name.trim()) return "Promotion name is required.";
  if (name.trim().length > 100) return "Maximum 100 characters.";

  return "";
}

// Validate discount percentage
function validateDiscount(value) {
  const discount = Number(value);

  if (
    value === "" ||
    !Number.isInteger(discount) ||
    discount < 1 ||
    discount > 100
  )
    return "Invalid discount value";

  return "";
}

// Validate minimum order price
function validateMinOrderPrice(value) {
  const price = Number(value);

  if (
    value === "" ||
    !Number.isFinite(price) ||
    price < 0 ||
    !/^\d+(\.\d{1,2})?$/.test(String(value))
  )
    return "Enter a valid price.";

  return "";
}

// Validate promotion start date and time
function validateStartDate(value, startDate, now) {
  if (!value || Number.isNaN(startDate.getTime()))
    return "Enter a valid start date.";

  if (startDate < now) return "Start date cannot be in the past.";

  return "";
}

// Validate promotion end date and time
function validateEndDate(value, endDate, now, startDate, startError) {
  if (!value || Number.isNaN(endDate.getTime()))
    return "Enter a valid end date.";

  if (endDate <= now) return "End date cannot be in the past.";

  if (!startError && endDate <= startDate)
    return "End date must be after start date.";

  return "";
}

// Check if promotion dates and times overlap
function hasOverlappingPromotion(promotions, startDate, endDate) {
  return promotions.some(
    (item) =>
      new Date(item.start_date) < endDate &&
      new Date(item.end_date) > startDate,
  );
}

// Validate promotion dates and overlapping promotions
function validatePromotionDates(promotion, promotions) {
  const errors = {};
  const startDate = new Date(promotion.start_date);
  const endDate = new Date(promotion.end_date);
  const now = new Date();

  const startError = validateStartDate(promotion.start_date, startDate, now);
  const endError = validateEndDate(
    promotion.end_date,
    endDate,
    now,
    startDate,
    startError,
  );

  if (startError) errors.start_date = startError;
  if (endError) errors.end_date = endError;

  if (
    !startError &&
    !endError &&
    hasOverlappingPromotion(promotions, startDate, endDate)
  )
    errors.end_date = "The selected dates overlap another promotion.";

  return errors;
}

// Validate all promotion fields
export const validatePromotion = (promotion, promotions = []) => {
  const errors = {};

  const nameError = validateName(promotion.name);
  const discountError = validateDiscount(promotion.discount_percentage);
  const priceError = validateMinOrderPrice(promotion.min_order_price);

  if (nameError) errors.name = nameError;
  if (discountError) errors.discount_percentage = discountError;
  if (priceError) errors.min_order_price = priceError;

  return {
    ...errors,
    ...validatePromotionDates(promotion, promotions),
  };
};
