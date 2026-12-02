import styles from "./categoryTypesList.module.css";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import InputField from "../../../General/InputField/InputField";
import Remove from "../../../General/Remove/Remove";
import { checkDuplicateType } from "../AddCategoryPopup/categoryValidation";
import {useState} from "react"; 

function CategoryTypesList({ types, onChange, maxTypes = 15, existingTypes=[] }) {
  const [touched, setTouched] = useState([]);
  //marking a field as touched
  function handleBlur(index, field) {
    setTouched((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        [field]: true,
      };
      return updated;
    });
  }
  //this function adds an empty input
  function handleAdd() {
    if (types.length >= maxTypes) return;
    onChange([
      ...types,
      {
        name: "",
        min_sales: "",
        sales_check_days: "",
      },
    ]);
  }

  //this function updates a specific category type input
  function handleChange(index, field, value) {
    const updatedTypes = [...types];
    updatedTypes[index] = {
      ...updatedTypes[index],
      [field]: value,
    };
    onChange(updatedTypes);
  }

  //this function removes a category type
  function handleRemove(index) {
    if (types.length === 1) return;
    onChange(types.filter((_, i) => i !== index));
    setTouched((prev) => prev.filter((_, i) => i !== index));
  }

  //check numeric fields validation
  function getNumberError(index, field) {
    if (!touched[index]?.[field]) return "";
    const value = types[index][field];
    if (String(value).trim() === "") return "This field is required";
    if (!Number.isInteger(Number(value)) || Number(value) <= 0)
      return "Enter a positive integer";
    return "";
  }

   return (
     <div className={styles.container}>
       <div className={styles.header}>
         <label className={styles.label}>Types</label>

         <GeneralBtn
           text="+ Add Type"
           type="button"
           onClick={handleAdd}
           disabled={types.length >= maxTypes}
           className={styles.addBtn}
         />
       </div>

       <div className={styles.types}>
         {types.map((type, index) => (
           <div className={styles.typeItem} key={index}>
             <div className={styles.typeHeader}>
               <span className={styles.typeTitle}>Type {index + 1}</span>

               {types.length > 1 && (
                 <Remove onClick={() => handleRemove(index)} />
               )}
             </div>

             <InputField
               label="Type Name"
               placeholder="Enter type name"
               value={type.name}
               onChange={(e) => handleChange(index, "name", e.target.value)}
               onBlur={() => handleBlur(index, "name")}
               error={
                 touched[index]?.name && type.name.trim() === ""
                   ? "Type name is required"
                   : checkDuplicateType(types, index, existingTypes)
                     ? "Type already exists in this category"
                     : ""
               }
             />

             <div className={styles.row}>
               <InputField
                 label="Minimum Sales"
                 placeholder="Enter minimum sales"
                 type="number"
                 value={type.min_sales}
                 onChange={(e) =>
                   handleChange(index, "min_sales", e.target.value)
                 }
                 onBlur={() => handleBlur(index, "min_sales")}
                 error={getNumberError(index, "min_sales")}
               />

               <InputField
                 label="Check After (Days)"
                 placeholder="Enter number of days"
                 type="number"
                 value={type.sales_check_days}
                 onChange={(e) =>
                   handleChange(index, "sales_check_days", e.target.value)
                 }
                 onBlur={() => handleBlur(index, "sales_check_days")}
                 error={getNumberError(index, "sales_check_days")}
               />
             </div>
           </div>
         ))}
       </div>
     </div>
   );
}
export default CategoryTypesList;
