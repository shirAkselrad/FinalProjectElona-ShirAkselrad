//dbSingleton.js
//Responsible for the connection between the BE and the database.
//Uses Singleton and Connection Pool and handles connection errors.
const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "elona",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

let connection; // Variable for storing a single connection

const dbSingleton = {
  getConnection: () => {
    if (!connection) {
      // Create a connection only once
      connection = mysql.createConnection({
        host: "localhost",
        user: "root",
        password: "",
        database: "elona",
      });

      // Connect to the database
      connection.connect((err) => {
        if (err) {
          console.error("Error connecting to database:", err);
          throw err;
        }
        console.log("Connected to MySQL!");
      });

      // Handle connection errors
      connection.on("error", (err) => {
        console.error("Database connection error:", err);
        if (err.code === "PROTOCOL_CONNECTION_LOST") {
          connection = null; // Update the connection state
        }
      });
    }

    return connection; // Return the current connection
  },
  getPoolConnection: (callback) => {
    pool.getConnection(callback);
  },
};

module.exports = dbSingleton;
