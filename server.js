const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'luca_super_secret_key_2024';

// ─── DATABASE ─────────────────────────────────────────────────────────────────
// Strip unsupported params like channel_binding from the DATABASE_URL
const rawUrl = process.env.DATABASE_URL || '';
let pool;

try {
  const u = new URL(rawUrl);

  pool = new Pool({
    host: u.hostname,
    port: parseInt(u.port) || 5432,
    database: u.pathname.replace('/', ''),
    user: u.username,
    password: u.password,
    // Only sslmode=require is needed — channel_binding is intentionally dropped
    ssl: { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
  });

  console.log('⏳ Pool created for host:', u.hostname);
} catch (parseErr) {
  console.error('❌ Could not parse DATABASE_URL:', parseErr.message);
  process.exit(1);
}

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
// FIX: Added more localhost ports to cover any Vite dev port (5173–5180)
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
    'http://localhost:5176',
    'http://localhost:5177',
    'http://localhost:5178',
    'http://localhost:5179',
    'http://localhost:5180',
  ],
  credentials: true,
}));
app.use(express.json());

// ─── AUTH MIDDLEWARE ──────────────────────────────────────────────────────────
const authenticate = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ msg: 'No token provided' });
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (err) {
    return res.status(403).json({ msg: 'Invalid or expired token' });
  }
};

// ─── DB HELPER ────────────────────────────────────────────────────────────────
const query = async (text, params) => {
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } finally {
    client.release();
  }
};

// ─── CREATE TABLES ────────────────────────────────────────────────────────────
const initDB = async () => {
  await query(`
    CREATE TABLE IF NOT EXISTS admins (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS rooms (
      id SERIAL PRIMARY KEY,
      admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
      room_number VARCHAR(20) NOT NULL,
      type VARCHAR(50) DEFAULT 'Single',
      status VARCHAR(20) DEFAULT 'available',
      price NUMERIC(10,2) DEFAULT 8000,
      created_at TIMESTAMP DEFAULT NOW(),
      UNIQUE(admin_id, room_number)
    )
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS tenants (
      id SERIAL PRIMARY KEY,
      admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(100),
      phone VARCHAR(20),
      room_id INTEGER REFERENCES rooms(id) ON DELETE SET NULL,
      status VARCHAR(20) DEFAULT 'Active',
      move_in_date DATE DEFAULT CURRENT_DATE,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS payments (
      id SERIAL PRIMARY KEY,
      admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
      tenant_id INTEGER REFERENCES tenants(id) ON DELETE SET NULL,
      amount NUMERIC(10,2) NOT NULL,
      method VARCHAR(50) DEFAULT 'M-Pesa',
      payment_date DATE DEFAULT CURRENT_DATE,
      notes TEXT,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS maintenance (
      id SERIAL PRIMARY KEY,
      admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
      room_id INTEGER REFERENCES rooms(id) ON DELETE SET NULL,
      title VARCHAR(200) NOT NULL,
      description TEXT,
      status VARCHAR(20) DEFAULT 'Pending',
      priority VARCHAR(20) DEFAULT 'Normal',
      reported_at TIMESTAMP DEFAULT NOW()
    )
  `);

  console.log('✅ All tables ready');
};

// ═════════════════════════════════════════════════════════════════════════════
//  AUTH ROUTES
// ═════════════════════════════════════════════════════════════════════════════

app.post('/api/register', async (req, res) => {
  try {
    const { full_name, email, password } = req.body;
    if (!full_name || !email || !password)
      return res.status(400).json({ msg: 'All fields are required' });

    const existing = await query('SELECT id FROM admins WHERE email=$1', [email]);
    if (existing.rows.length > 0)
      return res.status(409).json({ msg: 'Email already registered' });

    const password_hash = await bcrypt.hash(password, 10);
    const result = await query(
      'INSERT INTO admins (full_name, email, password_hash) VALUES ($1,$2,$3) RETURNING id, full_name, email',
      [full_name, email, password_hash]
    );
    const user = result.rows[0];
    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user.id, name: user.full_name, email: user.email } });
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).json({ msg: 'Registration failed: ' + err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ msg: 'Email and password required' });

    const result = await query('SELECT * FROM admins WHERE email=$1', [email]);
    if (result.rows.length === 0)
      return res.status(401).json({ msg: 'Invalid email or password' });

    const admin = result.rows[0];
    const isMatch = await bcrypt.compare(password, admin.password_hash);
    if (!isMatch)
      return res.status(401).json({ msg: 'Invalid email or password' });

    const token = jwt.sign({ id: admin.id, email: admin.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: admin.id, name: admin.full_name, email: admin.email } });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ msg: 'Login failed: ' + err.message });
  }
});

// ═════════════════════════════════════════════════════════════════════════════
//  ROOMS
// ═════════════════════════════════════════════════════════════════════════════

app.get('/api/rooms', authenticate, async (req, res) => {
  try {
    const result = await query(
      'SELECT * FROM rooms WHERE admin_id=$1 ORDER BY room_number ASC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error('Get rooms error:', err.message);
    res.status(500).json({ msg: 'Failed to fetch rooms' });
  }
});

app.post('/api/rooms', authenticate, async (req, res) => {
  try {
    const { room_number, type, status, price } = req.body;
    if (!room_number) return res.status(400).json({ msg: 'Room number is required' });

    const result = await query(
      'INSERT INTO rooms (admin_id, room_number, type, status, price) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [req.user.id, room_number, type || 'Single', status || 'available', parseFloat(price) || 8000]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ msg: 'Room number already exists' });
    console.error('Add room error:', err.message);
    res.status(500).json({ msg: 'Failed to add room' });
  }
});

app.put('/api/rooms/:id', authenticate, async (req, res) => {
  try {
    const { room_number, type, status, price } = req.body;
    const result = await query(
      'UPDATE rooms SET room_number=$1, type=$2, status=$3, price=$4 WHERE id=$5 AND admin_id=$6 RETURNING *',
      [room_number, type, status, parseFloat(price), req.params.id, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Room not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Update room error:', err.message);
    res.status(500).json({ msg: 'Failed to update room' });
  }
});

app.delete('/api/rooms/:id', authenticate, async (req, res) => {
  try {
    const result = await query(
      'DELETE FROM rooms WHERE id=$1 AND admin_id=$2 RETURNING id',
      [req.params.id, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Room not found' });
    res.json({ msg: 'Room deleted' });
  } catch (err) {
    console.error('Delete room error:', err.message);
    res.status(500).json({ msg: 'Failed to delete room' });
  }
});

// ═════════════════════════════════════════════════════════════════════════════
//  TENANTS
// ═════════════════════════════════════════════════════════════════════════════

app.get('/api/tenants', authenticate, async (req, res) => {
  try {
    const result = await query(`
      SELECT t.*, r.room_number
      FROM tenants t
      LEFT JOIN rooms r ON t.room_id = r.id
      WHERE t.admin_id = $1
      ORDER BY t.created_at DESC
    `, [req.user.id]);
    res.json(result.rows);
  } catch (err) {
    console.error('Get tenants error:', err.message);
    res.status(500).json({ msg: 'Failed to fetch tenants' });
  }
});

app.post('/api/tenants', authenticate, async (req, res) => {
  try {
    const { full_name, email, phone, room_id, status } = req.body;
    if (!full_name) return res.status(400).json({ msg: 'Name is required' });

    if (room_id) {
      const check = await query('SELECT id FROM rooms WHERE id=$1 AND admin_id=$2', [room_id, req.user.id]);
      if (check.rows.length === 0) return res.status(403).json({ msg: 'Room not found in your hostel' });
    }

    const result = await query(
      'INSERT INTO tenants (admin_id, full_name, email, phone, room_id, status) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [req.user.id, full_name, email || null, phone || null, room_id || null, status || 'Active']
    );

    if (room_id) {
      await query("UPDATE rooms SET status='occupied' WHERE id=$1 AND admin_id=$2", [room_id, req.user.id]);
    }

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Add tenant error:', err.message);
    res.status(500).json({ msg: 'Failed to add tenant' });
  }
});

app.put('/api/tenants/:id', authenticate, async (req, res) => {
  try {
    const { full_name, email, phone, room_id, status } = req.body;
    const result = await query(
      'UPDATE tenants SET full_name=$1, email=$2, phone=$3, room_id=$4, status=$5 WHERE id=$6 AND admin_id=$7 RETURNING *',
      [full_name, email || null, phone || null, room_id || null, status, req.params.id, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Tenant not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Update tenant error:', err.message);
    res.status(500).json({ msg: 'Failed to update tenant' });
  }
});

app.delete('/api/tenants/:id', authenticate, async (req, res) => {
  try {
    const tenant = await query(
      'SELECT room_id FROM tenants WHERE id=$1 AND admin_id=$2',
      [req.params.id, req.user.id]
    );
    if (tenant.rows.length === 0) return res.status(404).json({ msg: 'Tenant not found' });

    if (tenant.rows[0].room_id) {
      await query(
        "UPDATE rooms SET status='available' WHERE id=$1 AND admin_id=$2",
        [tenant.rows[0].room_id, req.user.id]
      );
    }
    await query('DELETE FROM tenants WHERE id=$1 AND admin_id=$2', [req.params.id, req.user.id]);
    res.json({ msg: 'Tenant removed' });
  } catch (err) {
    console.error('Delete tenant error:', err.message);
    res.status(500).json({ msg: 'Failed to delete tenant' });
  }
});

// ═════════════════════════════════════════════════════════════════════════════
//  PAYMENTS
// ═════════════════════════════════════════════════════════════════════════════

app.get('/api/payments', authenticate, async (req, res) => {
  try {
    const result = await query(`
      SELECT p.*, t.full_name as tenant_name, r.room_number
      FROM payments p
      LEFT JOIN tenants t ON p.tenant_id = t.id
      LEFT JOIN rooms r ON t.room_id = r.id
      WHERE p.admin_id = $1
      ORDER BY p.payment_date DESC
    `, [req.user.id]);
    res.json(result.rows);
  } catch (err) {
    console.error('Get payments error:', err.message);
    res.status(500).json({ msg: 'Failed to fetch payments' });
  }
});

app.post('/api/payments', authenticate, async (req, res) => {
  try {
    const { tenant_id, amount, method, payment_date, notes } = req.body;
    if (!tenant_id || !amount) return res.status(400).json({ msg: 'Tenant and amount are required' });

    const check = await query(
      'SELECT id FROM tenants WHERE id=$1 AND admin_id=$2',
      [tenant_id, req.user.id]
    );
    if (check.rows.length === 0) return res.status(403).json({ msg: 'Tenant not found in your hostel' });

    const result = await query(
      'INSERT INTO payments (admin_id, tenant_id, amount, method, payment_date, notes) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [req.user.id, tenant_id, parseFloat(amount), method || 'M-Pesa', payment_date || new Date(), notes || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Add payment error:', err.message);
    res.status(500).json({ msg: 'Failed to record payment' });
  }
});

// ═════════════════════════════════════════════════════════════════════════════
//  MAINTENANCE
// ═════════════════════════════════════════════════════════════════════════════

app.get('/api/maintenance', authenticate, async (req, res) => {
  try {
    const result = await query(`
      SELECT m.*, r.room_number
      FROM maintenance m
      LEFT JOIN rooms r ON m.room_id = r.id
      WHERE m.admin_id = $1
      ORDER BY m.reported_at DESC
    `, [req.user.id]);
    res.json(result.rows);
  } catch (err) {
    console.error('Get maintenance error:', err.message);
    res.status(500).json({ msg: 'Failed to fetch maintenance' });
  }
});

app.post('/api/maintenance', authenticate, async (req, res) => {
  try {
    const { room_id, title, description, priority } = req.body;
    if (!title) return res.status(400).json({ msg: 'Title is required' });

    if (room_id) {
      const check = await query('SELECT id FROM rooms WHERE id=$1 AND admin_id=$2', [room_id, req.user.id]);
      if (check.rows.length === 0) return res.status(403).json({ msg: 'Room not found in your hostel' });
    }

    const result = await query(
      'INSERT INTO maintenance (admin_id, room_id, title, description, priority) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [req.user.id, room_id || null, title, description || null, priority || 'Normal']
    );

    if (room_id) {
      await query(
        "UPDATE rooms SET status='maintenance' WHERE id=$1 AND admin_id=$2",
        [room_id, req.user.id]
      );
    }

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Add maintenance error:', err.message);
    res.status(500).json({ msg: 'Failed to log issue' });
  }
});

app.put('/api/maintenance/:id', authenticate, async (req, res) => {
  try {
    const { status } = req.body;
    const result = await query(
      'UPDATE maintenance SET status=$1 WHERE id=$2 AND admin_id=$3 RETURNING *',
      [status, req.params.id, req.user.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ msg: 'Request not found' });

    if (status === 'Resolved' && result.rows[0].room_id) {
      await query(
        "UPDATE rooms SET status='available' WHERE id=$1 AND admin_id=$2",
        [result.rows[0].room_id, req.user.id]
      );
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Update maintenance error:', err.message);
    res.status(500).json({ msg: 'Failed to update issue' });
  }
});

// ═════════════════════════════════════════════════════════════════════════════
//  STATS
// ═════════════════════════════════════════════════════════════════════════════

app.get('/api/stats', authenticate, async (req, res) => {
  try {
    const id = req.user.id;
    const [rooms, tenants, payments, maintenance] = await Promise.all([
      query('SELECT status, COUNT(*) as count FROM rooms WHERE admin_id=$1 GROUP BY status', [id]),
      query("SELECT COUNT(*) as count FROM tenants WHERE admin_id=$1 AND status='Active'", [id]),
      query('SELECT COALESCE(SUM(amount),0) as total FROM payments WHERE admin_id=$1 AND EXTRACT(MONTH FROM payment_date)=EXTRACT(MONTH FROM NOW())', [id]),
      query("SELECT COUNT(*) as count FROM maintenance WHERE admin_id=$1 AND status='Pending'", [id]),
    ]);

    const roomStats = { total: 0, available: 0, occupied: 0, maintenance: 0 };
    rooms.rows.forEach(r => {
      roomStats.total += parseInt(r.count);
      roomStats[r.status] = parseInt(r.count);
    });

    res.json({
      rooms: roomStats,
      activeTenants: parseInt(tenants.rows[0].count),
      monthlyRevenue: parseFloat(payments.rows[0].total),
      pendingMaintenance: parseInt(maintenance.rows[0].count),
    });
  } catch (err) {
    console.error('Stats error:', err.message);
    res.status(500).json({ msg: 'Failed to fetch stats' });
  }
});

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────
app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'error', db: err.message });
  }
});

// ═════════════════════════════════════════════════════════════════════════════
//  START SERVER
// ═════════════════════════════════════════════════════════════════════════════

app.listen(PORT, async () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  try {
    await pool.query('SELECT 1');
    console.log('✅ Connected to Neon PostgreSQL');
    await initDB();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
    console.error('\n👉 FIX: Check your .env DATABASE_URL — remove channel_binding=require');
    console.error('   It should end with: ?sslmode=require');
    console.error('   Then restart: node server.js\n');
  }
});

process.on('unhandledRejection', (err) => {
  console.error('⚠️  Unhandled error (server kept alive):', err.message);
});

process.on('uncaughtException', (err) => {
  console.error('⚠️  Uncaught exception (server kept alive):', err.message);
});