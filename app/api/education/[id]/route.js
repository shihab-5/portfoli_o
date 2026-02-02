import pool from '@/lib/db.js';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM education WHERE id=?', [id]);
    connection.release();
    
    if (rows.length === 0) {
      return Response.json({ success: false, error: 'Education not found' }, { status: 404 });
    }
    
    return Response.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error fetching education:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { school_name, school_url, degree, description, start_date, end_date } = body;
    
    const connection = await pool.getConnection();
    await connection.query(
      'UPDATE education SET school_name=?, school_url=?, degree=?, description=?, start_date=?, end_date=? WHERE id=?',
      [school_name, school_url, degree, description, start_date, end_date, id]
    );
    connection.release();
    
    return Response.json({ success: true });
  } catch (error) {
    console.error('Error updating education:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM education WHERE id=?', [id]);
    connection.release();
    
    return Response.json({ success: true });
  } catch (error) {
    console.error('Error deleting education:', error);
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
}
