//reportPreviewPopupReqs.js
//responsible for downloading the PDF report.

//download the selected report
export function downloadReport(url) {
  const separator = url.includes("?") ? "&" : "?";
  window.location.href = `${url}${separator}download=true`;
}
