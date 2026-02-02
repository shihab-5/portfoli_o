import mysql from 'mysql2/promise';

const poolConfig = {
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  database: process.env.MYSQL_DATABASE || 'portfolio_db',
  port: process.env.MYSQL_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// Only add password if it's not empty
if (process.env.MYSQL_PASSWORD) {
  poolConfig.password = process.env.MYSQL_PASSWORD;
}

const pool = mysql.createPool(poolConfig);

export const getConnection = () => pool.getConnection();

export default pool;
