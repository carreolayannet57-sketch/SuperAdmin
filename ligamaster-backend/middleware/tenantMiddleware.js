const pool = require('../config/db');

module.exports = async (req, res, next) => {
  try {
    const tenant_id = req.user.tenant_id || 1;

    const result = await pool.query(
      'SELECT estatus_pago FROM tenants WHERE id = $1',
      [tenant_id]
    );

    // Si no existe el tenant, permitir acceso igualmente (para desarrollo)
    if (!result.rows[0]) {
      console.warn(`Advertencia: Tenant ${tenant_id} no encontrado, permitiendo acceso`);
      return next();
    }

    if (!result.rows[0].estatus_pago) {
      return res.status(403).json({ error: 'Liga suspendida por falta de pago' });
    }

    next();
  } catch (err) {
    console.error('Error en tenantMiddleware:', err);
    res.status(500).json({ error: 'Error verificando acceso a la liga' });
  }
};