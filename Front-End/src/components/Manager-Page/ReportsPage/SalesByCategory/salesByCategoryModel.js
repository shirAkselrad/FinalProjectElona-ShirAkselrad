//salesByCategoryModel.js
//responsible for preparing and calculating sales data.

//prepare main categories data
export function prepareCategories(salesData) {
  return salesData.map((item) => ({
    name: item.category,
    value: Number(item.sales),
  }));
}

//prepare category types
export function prepareTypes(salesData) {
  const types = [];

  for (let i = 0; i < salesData.length; i++) {
    const category = salesData[i];

    for (let j = 0; j < category.types.length; j++) {
      const type = category.types[j];

      types.push({
        name: type.type,
        value: Number(type.sales),
        categoryIndex: i,
        typeIndex: j,
      });
    }
  }

  return types;
}

//calculate total sales
export function calculateTotalSales(categories) {
  let total = 0;

  for (const category of categories) {
    total += category.value;
  }

  return total;
}
