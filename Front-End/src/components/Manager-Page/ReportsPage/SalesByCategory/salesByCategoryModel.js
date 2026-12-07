//salesByCategoryModel.js
//responsible for preparing and calculating sales data.

//prepare main categories data
export function prepareCategories(salesData) {
  return salesData.map((item) => ({
    name: item.category,
    value: Number(item.sales),
  }));
}

//prepare category types for the outer ring
export function prepareTypes(salesData) {
  return salesData.flatMap((category, categoryIndex) =>
    category.types.map((type, typeIndex) => ({
      name: type.type,
      value: Number(type.sales),
      categoryIndex,
      typeIndex,
    })),
  );
}

//calculate total sales
export function calculateTotalSales(categories) {
  return categories.reduce((sum, category) => sum + category.value, 0);
}
