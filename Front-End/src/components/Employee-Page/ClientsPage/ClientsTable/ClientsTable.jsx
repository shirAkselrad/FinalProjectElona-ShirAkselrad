//ClientsTable.jsx
//responsible for displaying the clients and users table.
//also handles opening and closing the edit client popup.

import styles from "./clientsTable.module.css";
import ClientRow from "../ClientRow/ClientRow.jsx";
import EditClientPopup from "../EditClientPopup/EditClientPopup.jsx";
import { useState } from "react";

function ClientsTable({ clients, onSave, isManager = false }) {
  //the selected client for editing
  const [selectedClient, setSelectedClient] = useState(null);

  return (
    <div>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          {/*table headings*/}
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

          {/*display all clients and users*/}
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

      {/*display the selected client for editing*/}
      {selectedClient && (
        <EditClientPopup
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
          onSave={onSave}
          isManager={isManager}
        />
      )}
    </div>
  );
}

export default ClientsTable;
