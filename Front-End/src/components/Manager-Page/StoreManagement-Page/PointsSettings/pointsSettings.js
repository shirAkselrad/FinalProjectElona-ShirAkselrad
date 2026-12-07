// validatePointsSettings.js
// Contains validation for the points settings.
// Checks minimum order price and points percentage values.

// Validates the points settings and returns validation errors.
export const validatePointsSettings = (settings) => {
  const errors = {};
  const minPrice = Number(settings.min_order_price);
  const percenatge = Number(settings.earning_percentage);
  const maxRedemption = Number(settings.max_redemption_percentage);

  //invalid min_order_price value
  if (
    settings.min_order_price === "" ||
    !Number.isFinite(minPrice) ||
    minPrice < 0 ||
    !/^\d+(\.\d{1,2})?$/.test(String(settings.min_order_price))
  )
    errors.min_order_price = "Enter a valid minimum order price.";

  //invalid earning_percentage value
  if (
    settings.earning_percentage === "" ||
    !Number.isFinite(percenatge) ||
    percenatge < 0 ||
    percenatge > 100 ||
    !/^\d+(\.\d{1,2})?$/.test(String(settings.earning_percentage))
  )
    errors.earning_percentage = "Enter a valid percentage between 0 and 100.";

  //invalid max_redemption percentage value
  if (
    settings.max_redemption_percentage == null ||
    settings.max_redemption_percentage === "" ||
    !Number.isFinite(maxRedemption) ||
    maxRedemption < 0 ||
    maxRedemption > 100 ||
    !/^\d+(\.\d{1,2})?$/.test(String(settings.max_redemption_percentage))
  )
    errors.max_redemption_percentage =
      "Enter a valid percentage between 0 and 100.";
  return errors;
};
