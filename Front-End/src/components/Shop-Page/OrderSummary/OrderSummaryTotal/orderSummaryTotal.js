//orderSummaryTotal.js
//responsible for calculating the order total and VAT breakdown.
//validates the VAT percentage and calculates the amount before VAT.

//calculating the order total and VAT breakdown
export function calculateOrderVat(order, vatPercentage) {
  const finalTotal = Number(order.final_total || 0);
  const vatValue = vatPercentage ?? order.vat_percentage;
  const vatRate = Number(vatValue);
  const hasVat =
    vatValue !== null &&
    vatValue !== undefined &&
    vatValue !== "" &&
    Number.isFinite(vatRate) &&
    vatRate >= 0 &&
    vatRate <= 100;
  const totalBeforeVat = hasVat
    ? Number((finalTotal / (1 + vatRate / 100)).toFixed(2))
    : 0;
  const vatAmount = hasVat
    ? Number((finalTotal - totalBeforeVat).toFixed(2))
    : 0;
  return { finalTotal, vatRate, hasVat, totalBeforeVat, vatAmount };
}
