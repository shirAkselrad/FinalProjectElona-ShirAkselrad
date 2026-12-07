//RegisterForm.jsx
//responsible for displaying and managing the user registration form.
//handles user inputs, validation, account creation and registration messages.

import styles from "./registerForm.module.css";
import BackLink from "../../General/BackLink/BackLink.jsx";
import PageIntro from "../../General/PageIntro/PageIntro.jsx";
import InputField from "../../General/InputField/InputField.jsx";
import GeneralBtn from "../../General/GeneralBtn/GeneralBtn.jsx";
import AlreadyHave from "../../General/AlreadyHave/AlreadyHave.jsx";
import MessagePopup from "../../General/MessagePopup/MessagePopup.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  validateRegisterChange,
  validateRegisterBlur,
  checkRegisterValidation,
} from "./registerValidation.js";
import { createUser } from "./registerFormReqs.js";
import {
  initialRegisterFields,
  registerFieldRows,
  prepareUserData,
  getRegisterMessage,
} from "./registerForm.js";

//managing the user registration process
function RegisterForm() {
  const navigate = useNavigate();

  //keeps the user inputs
  const [user, setUser] = useState({ ...initialRegisterFields });

  //keeps the errors accroding the input type
  const [errors, setErrors] = useState({ ...initialRegisterFields });

  //while the values are sent to back end
  const [isSubmitting, setIsSubmitting] = useState(false);

  //This state is for the popup message after an attempt to sign in
  const [displayMessagePopup, setDisplayMessagePopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  //checking if all the fields are valids
  const isFormValid = checkRegisterValidation(user);

  //updates input values and their errors
  function handleChange(field, value) {
    const updatedUser = {
      ...user,
      [field]: value,
    };
    setUser(updatedUser);
    setErrors((prev) => validateRegisterChange(field, updatedUser, prev));
  }

  //validates the input after leaving it
  function handleBlur(field) {
    setErrors((prev) => validateRegisterBlur(field, user, prev));
  }

  //The function check if the form is valid if it does, call the createUser function
  async function handleSubmit(e) {
    e.preventDefault();

    //if the form is not valid or the form is already in a sending process
    if (!isFormValid || isSubmitting) return;
    //prepating the data
    const userData = prepareUserData(user);
    setIsSubmitting(true);
    try {
      const data = await createUser(userData);
      setDisplayMessagePopup(getRegisterMessage(data));
    } finally {
      setIsSubmitting(false);
    }
  }

  //handles popup closing
  function handlePopupClose() {
    if (displayMessagePopup.type === "success") {
      navigate("/loginPage");
    } else {
      setDisplayMessagePopup({
        show: false,
        message: "",
        type: "",
      });
    }
  }

  return (
    <div className={styles.registerForm}>
      <div className={styles.back}>
        <BackLink text="BACK TO SHOP" path="/" />
      </div>

      <PageIntro
        title="Create your account."
        description="Join ELONA and discover exclusive fashion."
      />

      <form onSubmit={handleSubmit} className={styles.form}>
        {/* displaying the registration fields by rows */}
        {registerFieldRows.map((fields) => (
          <div
            key={fields[0].name}
            className={
              fields[0].name === "verifyPassword"
                ? styles.verifyPassword
                : styles.row
            }
          >
            {fields.map((field) => (
              <InputField
                key={field.name}
                label={field.label}
                placeholder={field.placeholder}
                type={field.type}
                maxLength={field.maxLength}
                value={user[field.name]}
                error={errors[field.name]}
                onChange={(e) => handleChange(field.name, e.target.value)}
                onBlur={() => handleBlur(field.name)}
              />
            ))}
          </div>
        ))}

        <div className={styles.createAccount}>
          <GeneralBtn
            type="submit"
            text={isSubmitting ? "CREATING..." : "CREATE ACCOUNT"}
            disabled={!isFormValid || isSubmitting}
          />
        </div>

        <div className={styles.account}>
          <AlreadyHave
            path="/loginPage"
            text="Already have an account?"
            linkText="Log in"
          />
        </div>
      </form>

      {displayMessagePopup.show && (
        <MessagePopup
          message={displayMessagePopup.message}
          type={displayMessagePopup.type}
          onClose={handlePopupClose}
        />
      )}
    </div>
  );
}

export default RegisterForm;
