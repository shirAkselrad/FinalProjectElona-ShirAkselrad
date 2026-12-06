//DateTimePicker.jsx
//responsible for displaying the date and time picker.
//also displays the selected date and validation errors.

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import styles from "./dateTimePicker.module.css";
import useDateTimePicker from "./useDateTimePicker.js";

function DateTimePicker({
  label,
  value,
  onChange,
  minDate,
  maxDate,
  error,
  placeholder = "Select date and time",
  dateOnly = false,
}) {
  const { datePickerRef, selected, min, max, handleChange, handleSelect } =
    useDateTimePicker({
      value,
      onChange,
      minDate,
      maxDate,
      dateOnly,
    });

  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>

      {/*date and time selection*/}
      <div className={styles.inputWrapper}>
        <div className={styles.inputContent}>
          <DatePicker
            ref={datePickerRef}
            selected={selected}
            onChange={handleChange}
            onChangeRaw={() => {}}
            onSelect={handleSelect}
            showTimeSelect={!dateOnly}
            timeFormat="HH:mm"
            timeIntervals={15}
            dateFormat={dateOnly ? "dd/MM/yyyy" : "dd/MM/yyyy HH:mm"}
            minDate={min}
            maxDate={max}
            placeholderText={dateOnly ? "Select date" : placeholder}
            className={`${styles.input} ${error ? styles.inputError : ""}`}
            calendarClassName={styles.calendar}
          />
        </div>
      </div>

      {/*validation error*/}
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}

export default DateTimePicker;
