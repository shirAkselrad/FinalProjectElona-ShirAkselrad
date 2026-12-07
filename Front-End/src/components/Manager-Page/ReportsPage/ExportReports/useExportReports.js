//useExportReports.js
//responsible for managing report selection, dates and preview state.

import { useState } from "react";
import {
  buildReportUrl,
  checkReportAvailability,
} from "./exportReportsReqs.js";

const initialPopup = {
  show: false,
  message: "",
  type: "",
};

//validate the selected date range
function validateDateRange(requiresDates, from, to) {
  if (requiresDates && (!from || !to || from > to))
    return "Please select a valid date range";

  return "";
}

//handle report check result
function handleReportResult(
  result,
  url,
  setPopup,
  setPreviewUrl,
  setShowPreview,
) {
  const { response, data } = result;

  if (!response.ok || !data.success) {
    setPopup({
      show: true,
      message: data.message || "Couldn't generate report",
      type: data.code === "NO_REPORT_DATA" ? "info" : "error",
    });
    return;
  }

  setPreviewUrl(url);
  setShowPreview(true);
}

//handle report checking errors
function handlePreviewError(error, setPopup) {
  console.error("Error checking report:", error);

  setPopup({
    show: true,
    message: "Couldn't generate report",
    type: "error",
  });
}

//check report availability and prepare preview
async function previewReport(
  reportType,
  requiresDates,
  from,
  to,
  setError,
  setPopup,
  setPreviewUrl,
  setShowPreview,
) {
  if (!reportType) return;

  const validationError = validateDateRange(requiresDates, from, to);

  if (validationError) {
    setError(validationError);
    return;
  }

  setError("");
  const url = buildReportUrl(reportType, from, to, requiresDates);

  try {
    const result = await checkReportAvailability(url);
    handleReportResult(result, url, setPopup, setPreviewUrl, setShowPreview);
  } catch (error) {
    handlePreviewError(error, setPopup);
  }
}

//change the selected report type
function changeReportType(value, setReportType, setFrom, setTo, setError) {
  setReportType(value);
  setFrom("");
  setTo("");
  setError("");
}

//change the starting date
function changeFromDate(value, to, setFrom, setTo, setError) {
  setFrom(value);

  if (to && value && value > to) setTo("");

  setError("");
}

//change the ending date
function changeToDate(value, setTo, setError) {
  setTo(value);
  setError("");
}

//close report preview
function closeReportPreview(setShowPreview, setPreviewUrl) {
  setShowPreview(false);
  setPreviewUrl("");
}

//close result message
function closeReportMessage(setPopup) {
  setPopup(initialPopup);
}

//manage export reports state
function useExportReports() {
  const [reportType, setReportType] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [error, setError] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [popup, setPopup] = useState(initialPopup);

  const today = new Date();

  const requiresDates = ["inventory", "orders", "users"].includes(reportType);

  return {
    reportType,
    from,
    to,
    error,
    previewUrl,
    showPreview,
    popup,
    today,
    requiresDates,

    handleReportTypeChange: (value) =>
      changeReportType(value, setReportType, setFrom, setTo, setError),

    handleFromChange: (value) =>
      changeFromDate(value, to, setFrom, setTo, setError),

    handleToChange: (value) => changeToDate(value, setTo, setError),

    handlePreview: () =>
      previewReport(
        reportType,
        requiresDates,
        from,
        to,
        setError,
        setPopup,
        setPreviewUrl,
        setShowPreview,
      ),

    closePreview: () => closeReportPreview(setShowPreview, setPreviewUrl),

    closePopup: () => closeReportMessage(setPopup),
  };
}

export default useExportReports;
