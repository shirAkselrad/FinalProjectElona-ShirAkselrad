//shippingSettings.js
//responsible for validating the shipping settings.
//checks shipping price, delivery days and the delivery time range.

//validating the shipping price
function validateShippingPrice(settings, price, errors) {
  //invalid shipping_price value
  if (
    settings.shipping_price === "" ||
    !Number.isFinite(price) ||
    price < 0 ||
    !/^\d+(\.\d{1,2})?$/.test(String(settings.shipping_price))
  )
    errors.shipping_price = "Enter a valid shipping price";
}

//validating the minimum delivery days
function validateMinDeliveryDays(settings, minDays, errors) {
  //invalid min_delivery days value
  if (
    settings.min_delivery_days === "" ||
    !Number.isInteger(minDays) ||
    minDays < 0
  )
    errors.min_delivery_days = "Enter valid minimum delivery days";
}

//validating the maximum delivery days
function validateMaxDeliveryDays(settings, maxDays, errors) {
  //invalid max_delivery days value
  if (
    settings.max_delivery_days === "" ||
    !Number.isInteger(maxDays) ||
    maxDays < 0
  )
    errors.max_delivery_days = "Enter valid maximum delivery days";
}

//validating the delivery days range
function validateDeliveryDaysRange(minDays, maxDays, errors) {
  //checking validation between the min_delivery_days to yhe max_delivery_days
  if (
    !errors.min_delivery_days &&
    !errors.max_delivery_days &&
    maxDays < minDays
  )
    errors.max_delivery_days =
      "Maximum delivery days cannot be less than minimum delivery days";
}

//validating the shipping settings and returning validation errors
export const validateShippingSettings = (settings) => {
  const errors = {};
  const price = Number(settings.shipping_price);
  const minDays = Number(settings.min_delivery_days);
  const maxDays = Number(settings.max_delivery_days);

  validateShippingPrice(settings, price, errors);
  validateMinDeliveryDays(settings, minDays, errors);
  validateMaxDeliveryDays(settings, maxDays, errors);
  validateDeliveryDaysRange(minDays, maxDays, errors);

  return errors;
};
