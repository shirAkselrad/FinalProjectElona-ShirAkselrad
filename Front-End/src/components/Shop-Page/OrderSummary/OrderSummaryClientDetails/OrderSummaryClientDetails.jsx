//OrderSummaryClientDetails.jsx
//responsible for displaying and managing the client details form.
//supports updating client details during checkout and in the personal account.

import styles from "./orderSummaryClientDetails.module.css";
import InputLabel from "../../../General/InputLabel/InputLabel";
import EmptyInput from "../../../General/EmptyInput/EmptyInput";
import GeneralBtn from "../../../General/GeneralBtn/GeneralBtn";
import useClientForm from "../../../Employee-Page/ClientsPage/EditClientPopup/useClientForm";

import {
  clientFields,
  prepareClientData,
} from "./orderSummaryClientDetails.js";

import { updateClientReq } from "./orderSummaryClientDetailsReqs.js";

//displaying and managing the client details form
function OrderSummaryClientDetails({
  client,
  onSave,
  onContinue,
  onBack,
  mode = "checkout",
}) {
  const {
    client: clientData,
    errors,
    handleInputChange,
    handleInputBlur,
    isFormValid,
  } = useClientForm(client);

  //validating and submitting the updated client details
  async function handleSubmit(e) {
    e.preventDefault();

    //checking if all fields are valid
    if (!isFormValid) return;

    const updatedClient = prepareClientData(clientData);
    const data = await updateClientReq(updatedClient, mode);

    if (data?.success) {
      onSave?.(updatedClient);
      if (mode === "checkout") onContinue?.();
    }
  }

  return (
    <section className={styles.container}>
      <h2 className={styles.title}>
        {mode === "checkout" ? "CLIENT DETAILS" : "MY ACCOUNT"}
      </h2>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.fields}>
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
        </div>

        <div className={styles.save}>
          <div
            className={`${styles.actions} ${
              mode === "account" ? styles.singleAction : ""
            }`}
          >
            {mode === "checkout" && (
              <GeneralBtn
                type="button"
                text="BACK TO SHOP"
                onClick={onBack}
                className={styles.backButton}
              />
            )}

            <GeneralBtn
              type="submit"
              text={
                mode === "checkout"
                  ? "SAVE AND CONTINUE TO PAYMENT"
                  : "SAVE CHANGES"
              }
              disabled={!isFormValid}
              className={styles.paymentButton}
            />
          </div>
        </div>
      </form>
    </section>
  );
}

export default OrderSummaryClientDetails;
