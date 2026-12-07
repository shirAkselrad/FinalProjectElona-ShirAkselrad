//useReportPreviewPopup.js
//responsible for managing report preview state and actions.

import { useState, useEffect } from "react";
import { downloadReport } from "./reportPreviewPopupReqs.js";

//manage report preview state
function useReportPreviewPopup(url) {
  const [loading, setLoading] = useState(true);

  //reset loading when the report URL changes
  useEffect(() => {
    setLoading(true);
  }, [url]);

  //download the report
  function handleDownload() {
    downloadReport(url);
  }

  //finish loading the PDF preview
  function handleLoad() {
    setLoading(false);
  }

  return {
    loading,
    handleDownload,
    handleLoad,
  };
}

export default useReportPreviewPopup;
