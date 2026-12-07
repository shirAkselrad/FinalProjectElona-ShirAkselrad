//ExportReports.jsx
//responsible for displaying report selection and preview controls.

import styles from "./exportReports.module.css";

import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import DateTimePicker from "../../../General/DateTimePicker/DateTimePicker";
import GeneralSelection from "../../../General/GeneralSelection/GeneralSelection";
import ReportPreviewPopup from "../ReportPreviewPopup/ReportPreviewPopup.jsx";
import MessagePopup from "../../../General/MessagePopup/MessagePopup.jsx";

import useExportReports from "./useExportReports.js";

//available report types
const reportOptions = [
  { value: "", label: "Select report type" },
  { value: "users", label: "Users Report" },
  { value: "inventory", label: "Inventory Report" },
  { value: "orders", label: "Orders Report" },
  { value: "performance", label: "Sales Performance Report" },
];

function ExportReports() {
  const {
    reportType,
    from,
    to,
    error,
    previewUrl,
    showPreview,
    popup,
    today,
    requiresDates,
    handleReportTypeChange,
    handleFromChange,
    handleToChange,
    handlePreview,
    closePreview,
    closePopup,
  } = useExportReports();

  return (
    <section className={styles.exportReports}>
      <div className={styles.header}>
        <h2>Export Reports</h2>
        <p>Generate, preview and download reports in PDF format.</p>
      </div>

      <div className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>REPORT TYPE</label>

          <GeneralSelection
            value={reportType}
            options={reportOptions}
            onChange={(e) => handleReportTypeChange(e.target.value)}
          />
        </div>

        {requiresDates ? (
          <div className={styles.dateFields}>
            <DateTimePicker
              label="FROM"
              value={from}
              onChange={handleFromChange}
              maxDate={to || today}
              dateOnly
            />

            <DateTimePicker
              label="TO"
              value={to}
              onChange={handleToChange}
              minDate={from}
              maxDate={today}
              dateOnly
            />
          </div>
        ) : (
          <div className={styles.emptyDates}></div>
        )}

        <GeneralBtn
          text="PREVIEW REPORT"
          type="button"
          onClick={handlePreview}
          disabled={
            !reportType || (requiresDates && (!from || !to || from > to))
          }
          className={styles.exportBtn}
        />
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {showPreview && (
        <ReportPreviewPopup url={previewUrl} onClose={closePreview} />
      )}

      {popup.show && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={closePopup}
        />
      )}
    </section>
  );
}

export default ExportReports;
