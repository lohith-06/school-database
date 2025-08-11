const Joi = require('joi');
const pool = require('../db');

const schoolSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  address: Joi.string().min(1).max(500).required(),
  latitude: Joi.number().required(),
  longitude: Joi.number().required()
});

// Haversine formula - returns distance in meters
function haversineDistance(lat1, lon1, lat2, lon2) {
  const toRad = angle => (angle * Math.PI) / 180;
  const R = 6371000; // Earth radius in meters
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

exports.addSchool = async (req, res) => {
  try {
    const { error, value } = schoolSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { name, address, latitude, longitude } = value;
    const sql = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
    const [result] = await pool.execute(sql, [name, address, latitude, longitude]);
    return res.json({ id: result.insertId, name, address, latitude, longitude });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.listSchools = async (req, res) => {
  try {
    const qlat = parseFloat(req.query.lat);
    const qlng = parseFloat(req.query.lng);
    if (Number.isNaN(qlat) || Number.isNaN(qlng)) {
      return res.status(400).json({ error: 'Query params lat and lng are required and must be numbers' });
    }

    const [rows] = await pool.query('SELECT id, name, address, latitude, longitude FROM schools');
    const withDistance = rows.map(r => {
      const d = haversineDistance(qlat, qlng, parseFloat(r.latitude), parseFloat(r.longitude));
      return { ...r, distance_m: Math.round(d) };
    });
    withDistance.sort((a,b) => a.distance_m - b.distance_m);
    return res.json(withDistance);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};
