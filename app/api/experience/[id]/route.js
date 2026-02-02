import pool from '@/lib/db.js';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM experience WHERE id=?', [id]);
    connection.release();
    
    if (rows.length === 0) {
      return Response.json({ success: false, error: 'Experience not found' }, { status: 404 });
    }
    
    return Response.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching experience:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { company_name, company_url, designation, description, start_date, end_date } = body;
    
    const connection = await pool.getConnection();
    await connection.query(
      'UPDATE experience SET company_name=?, company_url=?, designation=?, description=?, start_date=?, end_date=? WHERE id=?',
      [company_name, company_url, designation, description, start_date, end_date, id]
    );
    connection.release();
    
    return Response.json({ success: true });
  } catch (error) {
    console.error('Error updating experience:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM experience WHERE id=?', [id]);
    connection.release();
    
    return Response.json({ success: true });
  } catch (error) {
    console.error('Error deleting experience:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
