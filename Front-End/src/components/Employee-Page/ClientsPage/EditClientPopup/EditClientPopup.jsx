//EditClientPopup.jsx
//responsible for displaying the edit user or client form.

import styles from "./editClientPopup.module.css";
import InputLabel from "../../../General/InputLabel/InputLabel.jsx";
import EmptyInput from "../../../General/EmptyInput/EmptyInput.jsx";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn.jsx";
import Remove from "../../../General/Remove/Remove.jsx";
import GeneralSelection from "../../../General/GeneralSelection/GeneralSelection.jsx";
import useEditClient from "./useEditClient.js";

//the available form fields
const clientFields = [
  { name: "first_name", label: "FIRST NAME", maxLength: 30 },
  { name: "last_name", label: "LAST NAME", maxLength: 30 },
  { name: "phone_num", label: "PHONE NUMBER", maxLength: 10 },
  { name: "city", label: "CITY", maxLength: 50 },
  { name: "street", label: "STREET", maxLength: 50 },
  { name: "house_num", label: "HOUSE NUMBER", maxLength: 5 },
];

function EditClientPopup({ client, onClose, onSave, isManager = false }) {
  const {
    client: clientData,
    errors,
    handleInputChange,
    handleInputBlur,
    isFormValid,
    handleSubmit,
  } = useEditClient(client, onSave, onClose, isManager);

  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        {/*popup title and close button*/}
        <div className={styles.top}>
          <h2 className={styles.title}>
            {isManager ? "Edit User" : "Edit Client"}
          </h2>

          <Remove onClick={onClose} className={styles.closeBtn} />
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {/*display the user details fields*/}
          {clientFields.map((field) => (
            <div className={styles.field} key={field.name}>
              <InputLabel text={field.label} />

              <EmptyInput
                value={clientData[field.name]}
                error={errors[field.name]}
                maxLength={field.maxLength}
                onChange={(e) => handleInputChange(field.name, e.target.value)}
                onBlur={(e) => handleInputBlur(field.name, e.target.value)}
              />
            </div>
          ))}

          {/*allow the manager to change the user role*/}
          {isManager && (
            <div className={styles.field}>
              <InputLabel text="ROLE" />

              <GeneralSelection
                value={clientData.role}
                options={["Client", "Employee", "Manager"]}
                onChange={(e) => handleInputChange("role", e.target.value)}
                onBlur={(e) => handleInputBlur("role", e.target.value)}
                error={errors.role}
              />
            </div>
          )}

          {/*save the updated user details*/}
          <div className={styles.save}>
            <GeneralBtn
              type="submit"
              text="SAVE CHANGES"
              disabled={!isFormValid}
            />
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditClientPopup;
