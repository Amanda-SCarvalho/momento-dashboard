import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  port:3307,
  password: "SUASENHA",
  database: "momento",
});

export default db;