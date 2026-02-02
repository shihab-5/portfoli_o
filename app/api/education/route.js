import pool from '@/lib/db.js';

export async function GET(request) {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM education ORDER BY start_date DESC');
    connection.release();
    
    return Response.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching education:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { school_name, school_url, degree, description, start_date, end_date } = body;
    
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO education (school_name, school_url, degree, description, start_date, end_date) VALUES (?, ?, ?, ?, ?, ?)',
      [school_name, school_url, degree, description, start_date, end_date]
    );
    connection.release();
    
    return Response.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Error creating education:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
