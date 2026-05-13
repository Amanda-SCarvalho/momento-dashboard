import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  port:3307,
  password: "MySQL@2022",
  database: "momento",
});

export default db;