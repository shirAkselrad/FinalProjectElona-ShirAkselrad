//reportSettings.js
//contains the titles and table columns of each report.

const reportSettings = {
  users: {
    title: "Users Report",
    columns: [
      { key: "first_name", label: "First Name" },
      { key: "last_name", label: "Last Name" },
      { key: "email", label: "Email" },
      { key: "username", label: "Username" },
      { key: "phone_num", label: "Phone" },
      { key: "city", label: "City" },
      { key: "role", label: "Role" },
      { key: "status", label: "Status" },
      { key: "points", label: "Points" },
      { key: "creation_date", label: "Created At" },
    ],
  },

  inventory: {
    title: "Inventory Report",
    columns: [
      { key: "product_id", label: "Product ID" },
      { key: "name", label: "Name" },
      { key: "category", label: "Category" },
      { key: "type", label: "Type" },
      { key: "colors", label: "Colors" },
      { key: "price", label: "Price" },
      { key: "discount", label: "Discount" },
      { key: "quantity", label: "Quantity" },
      { key: "min_stock", label: "Min Stock" },
      { key: "status", label: "Status" },
      { key: "creation_date", label: "Created At" },
    ],
  },

  orders: {
    title: "Orders Report",
    columns: [
      { key: "order_id", label: "Order ID" },
      { key: "client_email", label: "Client" },
      { key: "total_items", label: "Items" },
      { key: "total_price", label: "Total Price" },
      { key: "shipping", label: "Shipping" },
      { key: "points_used", label: "Points Used" },
      { key: "final_price", label: "Final Price" },
      { key: "status", label: "Status" },
      { key: "created_at", label: "Created At" },
    ],
  },
};

module.exports = reportSettings;
