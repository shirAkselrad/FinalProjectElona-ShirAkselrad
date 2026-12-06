//GeneralRangeSlider.jsx
//responsible for displaying a range slider with two handles.
//displays the selected values and allowed range limits.

import styles from "./generalRangeSlider.module.css";
import useGeneralRangeSlider from "./useGeneralRangeSlider.js";

function GeneralRangeSlider({
  min,
  max,
  minValue,
  maxValue,
  unit = "",
  onChange,
}) {
  const { range, minLimit, maxLimit, minPercent, maxPercent, updateRange } =
    useGeneralRangeSlider({
      min,
      max,
      minValue,
      maxValue,
      onChange,
    });

  return (
    <div className={styles.container}>
      {/*selected range values*/}
      <div className={styles.values}>
        <span>
          {range.min} {unit}
        </span>
        <span>
          {range.max} {unit}
        </span>
      </div>

      {/*range slider*/}
      <div className={styles.slider}>
        <div className={styles.track} />

        <div
          className={styles.selectedTrack}
          style={{
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        />

        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step="1"
          value={range.min}
          onChange={(e) => updateRange("min", e.target.value)}
          className={`${styles.rangeInput} ${styles.minRange}`}
          aria-label={`Minimum ${unit}`}
        />

        <input
          type="range"
          min={minLimit}
          max={maxLimit}
          step="1"
          value={range.max}
          onChange={(e) => updateRange("max", e.target.value)}
          className={`${styles.rangeInput} ${styles.maxRange}`}
          aria-label={`Maximum ${unit}`}
        />
      </div>

      {/*range limits*/}
      <div className={styles.limits}>
        <span>
          {minLimit} {unit}
        </span>
        <span>
          {maxLimit} {unit}
        </span>
      </div>
    </div>
  );
}

export default GeneralRangeSlider;
