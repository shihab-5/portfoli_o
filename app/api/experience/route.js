import pool from '@/lib/db.js';

export async function GET(request) {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM experience ORDER BY start_date DESC');
    connection.release();
    
    return Response.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error fetching experience:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { company_name, company_url, designation, description, start_date, end_date } = body;
    
    const connection = await pool.getConnection();
    const [result] = await connection.query(
      'INSERT INTO experience (company_name, company_url, designation, description, start_date, end_date) VALUES (?, ?, ?, ?, ?, ?)',
      [company_name, company_url, designation, description, start_date, end_date]
    );
    connection.release();
    
    return Response.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Error creating experience:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
