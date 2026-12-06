//useGeneralRangeSlider.js
//responsible for managing the selected range.
//handles range updates, limits and slider percentages.

import { useState, useEffect } from "react";

//get the selected range values
function getSelectedRange(minValue, maxValue, minLimit, maxLimit) {
  return {
    min: minValue === "" ? minLimit : Number(minValue),
    max: maxValue === "" ? maxLimit : Number(maxValue),
  };
}

//adjust the selected range to the allowed limits
function getSyncedRange(minValue, maxValue, minLimit, maxLimit) {
  const selected = getSelectedRange(minValue, maxValue, minLimit, maxLimit);

  return {
    min: Math.max(minLimit, Math.min(selected.min, selected.max)),
    max: Math.min(maxLimit, Math.max(selected.max, selected.min)),
  };
}

//manage and synchronize the selected range
function useRangeState(minValue, maxValue, minLimit, maxLimit) {
  const [range, setRange] = useState(() =>
    getSelectedRange(minValue, maxValue, minLimit, maxLimit),
  );

  useEffect(() => {
    setRange(getSyncedRange(minValue, maxValue, minLimit, maxLimit));
  }, [minValue, maxValue, minLimit, maxLimit]);

  return [range, setRange];
}

//calculate the selected track percentages
function getRangePercentages(range, minLimit, maxLimit) {
  const difference = maxLimit - minLimit || 1;

  return {
    minPercent: ((range.min - minLimit) / difference) * 100,
    maxPercent: ((range.max - minLimit) / difference) * 100,
  };
}

//update the selected range without crossing its values
function getUpdatedRange(range, type, value) {
  const number = Number(value);

  return {
    ...range,
    [type]:
      type === "min"
        ? Math.min(number, range.max)
        : Math.max(number, range.min),
  };
}

//prepare the range values for the parent component
function getRangeValues(range, minLimit, maxLimit) {
  return {
    minValue: range.min === minLimit ? "" : String(range.min),
    maxValue: range.max === maxLimit ? "" : String(range.max),
  };
}

//manage the range slider
function useGeneralRangeSlider({ min, max, minValue, maxValue, onChange }) {
  const minLimit = Math.floor(Number(min));
  const maxLimit = Math.ceil(Number(max));

  const [range, setRange] = useRangeState(
    minValue,
    maxValue,
    minLimit,
    maxLimit,
  );

  const { minPercent, maxPercent } = getRangePercentages(
    range,
    minLimit,
    maxLimit,
  );

  function updateRange(type, value) {
    const updatedRange = getUpdatedRange(range, type, value);
    setRange(updatedRange);
    onChange(getRangeValues(updatedRange, minLimit, maxLimit));
  }

  return { range, minLimit, maxLimit, minPercent, maxPercent, updateRange };
}

export default useGeneralRangeSlider;
