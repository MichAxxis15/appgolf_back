const bcrypt = require('bcrypt');
const User = require('../models/User');
const Role = require('../models/Role');

async function createDefaultRolesAndAdmin() {
  try {
    const defaultRoles = [
      { name: 'admin', description: 'Administrador del sistema' },
      { name: 'player', description: 'Jugador' },
      { name: 'marshal', description: 'Marshal del campo' },
      { name: 'caddie', description: 'Caddie del jugador' }
    ];

    for (const roleData of defaultRoles) {
      const [role, created] = await Role.findOrCreate({
        where: { name: roleData.name },
        defaults: roleData
      });

      if (created) {
        console.log(`Rol '${roleData.name}' creado.`);
      }
    }
    const adminRole = await Role.findOne({ where: { name: 'admin' } });

    if (!adminRole) {
      console.error("No se pudo crear el admin");
      return;
    }

    const adminEmail = process.env.ADMIN_EMAIL || '.com';
    const adminPassword = process.env.ADMIN_PASSWORD || '--';

    const adminExists = await User.findOne({ where: { email: adminEmail } });

    if (adminExists) {
      console.log('Administrador ya existe, saltando creación.');
      return;
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    await User.create({
      name: 'Administrador',
      email: adminEmail,
      passwordHash: hashedPassword,
      roleId: adminRole.id,
      memberNumber: null,
      status: true
    });

    console.log('Usuario administrador creado con éxito.');
  } catch (error) {
    console.error("Error creando roles o administrador:", error);
  }
}

module.exports = createDefaultRolesAndAdmin;
