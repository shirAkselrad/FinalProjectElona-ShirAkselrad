//ReportPreviewPopup.jsx
//responsible for displaying the PDF report preview.

import styles from "./reportPreviewPopup.module.css";

import Remove from "../../../General/Remove/Remove";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";

import useReportPreviewPopup from "./useReportPreviewPopup.js";

function ReportPreviewPopup({ url, onClose }) {
  const { loading, handleDownload, handleLoad } = useReportPreviewPopup(url);

  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <div className={styles.header}>
          <h2 className={styles.title}>Report Preview</h2>

          <Remove onClick={onClose} />
        </div>

        <div className={styles.previewContainer}>
          {loading && (
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <span>Loading report...</span>
            </div>
          )}

          <iframe
            src={url}
            title="PDF Report Preview"
            className={styles.pdfPreview}
            onLoad={handleLoad}
            style={{
              visibility: loading ? "hidden" : "visible",
            }}
          />
        </div>

        <div className={styles.footer}>
          <GeneralBtn
            text="DOWNLOAD PDF"
            type="button"
            onClick={handleDownload}
            disabled={loading}
            className={styles.downloadBtn}
          />
        </div>
      </div>
    </div>
  );
}

export default ReportPreviewPopup;
