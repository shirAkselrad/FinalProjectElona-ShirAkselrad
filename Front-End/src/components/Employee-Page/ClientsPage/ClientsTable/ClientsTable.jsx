import styles from "./clientsTable.module.css";
import ClientRow from "../ClientRow/ClientRow.jsx";
import EditClientPopup from "../../ClientsPage/EditClientPopup/EditClientPopup.jsx";
import { useState } from "react";

/**
 *
 * @param {clients} param0
 * @returns ClientsTable
 */
function ClientsTable({ clients, onSave, isManager = false }) {
  //state variable which is the selectedClient to have changes in, by default null
  const [selectedClient, setSelectedClient] = useState(null);

  return (
    <>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Phone Number</th>
              <th>City</th>
              <th>Street</th>
              <th>House Number</th>
              <th>Email</th>
              {isManager && <th>Role</th>}
              <th>Points</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>

          {/*going through all the clients and building the clients table*/}
          <tbody>
            {clients.map((client) => (
              <ClientRow
                key={client.email}
                client={client}
                onEdit={() => setSelectedClient(client)}
                onRemove={onSave}
                isManager={isManager}
              />
            ))}
          </tbody>
        </table>
      </div>

      {selectedClient && (
        <EditClientPopup
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
          onSave={onSave}
          isManager={isManager}
        />
      )}
    </>
  );
}

export default ClientsTable;
