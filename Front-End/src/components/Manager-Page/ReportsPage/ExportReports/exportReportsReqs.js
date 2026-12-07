//exportReportsReqs.js
//responsible for preparing and checking report requests.

//build the selected report URL
export function buildReportUrl(reportType, from, to, requiresDates) {
  return requiresDates
    ? `/api/manager/reports/${reportType}?from=${from}&to=${to}`
    : `/api/manager/reports/${reportType}`;
}

//check if the selected report can be generated
export async function checkReportAvailability(url) {
  const separator = url.includes("?") ? "&" : "?";
  const response = await fetch(`${url}${separator}checkOnly=true`);
  const data = await response.json();

  return { response, data };
}
