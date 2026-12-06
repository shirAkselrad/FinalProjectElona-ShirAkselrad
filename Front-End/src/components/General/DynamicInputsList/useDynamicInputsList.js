//useDynamicInputsList.js
//responsible for adding, updating and removing dynamic inputs.

function useDynamicInputsList(values, onChange, maxInputs) {
  function handleAdd() {
    if (values.length >= maxInputs) return;
    onChange([...values, ""]);
  }

  function handleChange(index, newValue) {
    const updatedValues = [...values];
    updatedValues[index] = newValue;
    onChange(updatedValues);
  }

  function handleRemove(index) {
    const updatedValues = values.filter((_, i) => i !== index);
    onChange(updatedValues);
  }

  return { handleAdd, handleChange, handleRemove };
}

export default useDynamicInputsList;
