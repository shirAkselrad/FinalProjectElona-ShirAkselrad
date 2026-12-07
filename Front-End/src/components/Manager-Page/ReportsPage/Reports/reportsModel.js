//reportsModel.js
//responsible for preparing the default reports date range.

//format date as YYYY-MM-DD
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

//get the default period (last 30 days)
export function getDefaultPeriod() {
  const to = new Date();
  const from = new Date(to);

  from.setDate(from.getDate() - 30);

  return {
    from: formatDate(from),
    to: formatDate(to),
  };
}
