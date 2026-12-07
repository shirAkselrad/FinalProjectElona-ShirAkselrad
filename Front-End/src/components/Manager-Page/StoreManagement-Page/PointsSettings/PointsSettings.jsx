//PointsSettings.jsx
//responsible for displaying the loyalty points settings.
//allows the manager to edit and save the points settings.

import styles from "./pointsSettings.module.css";
import InputField from "../../../General/InputField/InputField";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import MessagePopup from "../../../General/MessagePopup/MessagePopup";
import usePointsSettings from "./usePointsSettings.js";

//displaying the loyalty points settings
function PointsSettings() {
  const {
    settings,
    errors,
    popup,
    setPopup,
    handleChange,
    handleSave,
    isSavedDisabled,
  } = usePointsSettings();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Loyalty Points Settings</h2>
        <p>Manage how customers earn and use loyalty points.</p>
      </div>
      <div className={styles.fields}>
        <InputField
          label="Minimum Order Price For Points Redemption"
          type="number"
          step="0.01"
          error={errors.min_order_price}
          value={settings.min_order_price}
          onChange={(e) => handleChange("min_order_price", e.target.value)}
          onFocus={(e) => e.target.select()}
        />

        <InputField
          label="Points Earning Percentage (%)"
          type="number"
          step="0.01"
          error={errors.earning_percentage}
          value={settings.earning_percentage}
          onFocus={(e) => e.target.select()}
          onChange={(e) => handleChange("earning_percentage", e.target.value)}
        />

        <InputField
          label="Maximum Points Redemption (%)"
          type="number"
          step="0.01"
          error={errors.max_redemption_percentage}
          value={settings.max_redemption_percentage}
          onFocus={(e) => e.target.select()}
          onChange={(e) =>
            handleChange("max_redemption_percentage", e.target.value)
          }
        />
      </div>
      <div className={styles.pointsNote}>
        <strong>Important Note:</strong> Earned loyalty points are always
        rounded up to the nearest whole number.
      </div>
      <div className={styles.actions}>
        <GeneralBtn
          text="SAVE CHANGES"
          onClick={handleSave}
          disabled={isSavedDisabled}
        />
      </div>
      {popup && (
        <MessagePopup
          message={popup.message}
          type={popup.type}
          onClose={() => setPopup(null)}
          autoClose={false}
        />
      )}
    </div>
  );
}
export default PointsSettings;
