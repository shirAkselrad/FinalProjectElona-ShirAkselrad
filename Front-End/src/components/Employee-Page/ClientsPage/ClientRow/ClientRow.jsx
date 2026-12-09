//ClientRow.jsx
//responsible for displaying the user's details in the table.
//allows editing, removing and restoring users.

import styles from "./clientRow.module.css";

import EditBtn from "../../../General/EditBtn/EditBtn.jsx";
import BrightGeneralBtn from "../../../General/BrightGeneralBtn/BrightGeneralBtn.jsx";
import MessagePopup from "../../../General/MessagePopup/MessagePopup.jsx";
import useClientRow from "./useClientRow";

//format the user's creation date
function formatDate(date) {
  return date ? new Date(date).toLocaleDateString("en-GB") : "-";
}

//format the demo email address for display only
function formatEmail(email) {
  const prefix = "shir556202+";

  if (email.startsWith(prefix) && email.endsWith("@gmail.com"))
    return email.replace(prefix, "");

  return email;
}

function ClientRow({ client, onEdit, onRemove, isManager = false }) {
  const { displayMessagePopup, changeStatus, closePopup } = useClientRow(
    client,
    isManager,
    onRemove,
  );

  return (
    <tr
      className={`${styles.row} ${
        client.status === "Not Active" ? styles.removedRow : ""
      }`}
    >
      <td>{client.first_name}</td>
      <td>{client.last_name}</td>
      <td>{client.phone_num}</td>
      <td>{client.city}</td>
      <td>{client.street}</td>
      <td>{client.house_num}</td>
      <td>{formatEmail(client.email)}</td>

      {/*display the user role in the manager interface*/}
      {isManager && (
        <td>
          <span
            className={`${styles.role} ${
              styles[client.role?.toLowerCase()] || ""
            }`}
          >
            {client.role}
          </span>
        </td>
      )}

      <td>{client.role === "Employee" ? "-" : client.points}</td>

      <td>{formatDate(client.creation_date)}</td>

      {/*user actions*/}
      <td>
        <div className={styles.actions}>
          <EditBtn onClick={onEdit} className={styles.editBtn} />

          <BrightGeneralBtn
            text={client.status === "Active" ? "REMOVE" : "RESTORE"}
            onClick={changeStatus}
          />
        </div>

        {displayMessagePopup.show && (
          <MessagePopup
            message={displayMessagePopup.message}
            type={displayMessagePopup.type}
            onClose={closePopup}
          />
        )}
      </td>
    </tr>
  );
}

export default ClientRow;
