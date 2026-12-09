//useDateTimePicker.js
//responsible for managing date and time selection.
//handles date formatting, date ranges and calendar closing.

import { useRef } from "react";

//add a leading zero to a number
function pad(num) {
  return String(num).padStart(2, "0");
}

//convert a date into a local date string
function formatLocalDateTime(date, dateOnly) {
  if (!date || Number.isNaN(date.getTime())) return "";

  const datePart = `${date.getFullYear()}-${pad(
    date.getMonth() + 1,
  )}-${pad(date.getDate())}`;

  if (dateOnly) return datePart;

  return `${datePart}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

//convert a value into a valid Date object
//convert a value into a valid Date object
function parseDate(dateValue, dateOnly) {
  if (!dateValue) return null;

  let date = new Date(dateValue);

  if (dateOnly && typeof dateValue === "string") {
    const [year, month, day] = dateValue.split("-").map(Number);
    date = new Date(year, month - 1, day);
  }

  return isNaN(date.getTime()) ? null : date;
}
//check if the selected date is within the allowed range
function isDateInRange(date, min, max) {
  if (!date) return true;
  if (Number.isNaN(date.getTime())) return false;
  if (min && date < min) return false;
  if (max && date > max) return false;

  return true;
}

//check if the calendar should be closed
function shouldClosePicker(event, dateOnly) {
  return (
    !dateOnly && event?.target?.closest(".react-datepicker__time-list-item")
  );
}

//manage the date and time picker
function useDateTimePicker({ value, onChange, minDate, maxDate, dateOnly }) {
  const datePickerRef = useRef(null);
  const selected = parseDate(value, dateOnly);
  const min = parseDate(minDate, dateOnly);
  const max = parseDate(maxDate, dateOnly);

  function handleChange(date) {
    if (!isDateInRange(date, min, max)) return;

    onChange(formatLocalDateTime(date, dateOnly));
  }

  function handleSelect(date, event) {
    if (shouldClosePicker(event, dateOnly))
      datePickerRef.current?.setOpen(false);
  }

  return { datePickerRef, selected, min, max, handleChange, handleSelect };
}

export default useDateTimePicker;
