// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🔍 Iniciando seed...');
  
  try {
    // Crear categorías primero
    const categories = [
      { name: 'ENTRADA' },
      { name: 'PRINCIPAL' },
      { name: 'POSTRE' }
    ];

    for (const category of categories) {
      await prisma.category.upsert({
        where: { name: category.name },
        update: {},
        create: category
      });
    }
    console.log('✅ Categorías creadas');

    // Crear usuario admin
    const password = await bcrypt.hash('Pass1234', 10);
    const user = await prisma.user.upsert({
      where: { email: 'admin@example.com' },
      update: {},
      create: {
        email: 'admin@example.com',
        password: password,
        role: 'ADMIN',
      },
    });
    console.log('✅ Usuario admin creado:', user.email);

    // Obtener las categorías
    const entrada = await prisma.category.findUnique({ where: { name: 'ENTRADA' } });
    const principal = await prisma.category.findUnique({ where: { name: 'PRINCIPAL' } });
    const postre = await prisma.category.findUnique({ where: { name: 'POSTRE' } });

    // Crear platos
    await prisma.plato.createMany({
      data: [
        {
          name: 'Ceviche Clásico',
          description: 'Pescado fresco marinado en limón con cebolla y ají limo',
          price: 25.90,
          categoryId: entrada.id,
          available: true
        },
        {
          name: 'Lomo Saltado',
          description: 'Trozos de lomo de res salteados con cebolla, tomate y papas fritas',
          price: 32.50,
          categoryId: principal.id,
          available: true
        },
        {
          name: 'Suspiro a la Limeña',
          description: 'Postre tradicional peruano a base de manjar blanco y merengue',
          price: 15.00,
          categoryId: postre.id,
          available: true
        }
      ],
      skipDuplicates: true,
    });
    
    console.log('✅ Platos creados exitosamente');
    
  } catch (error) {
    console.error('❌ Error en el seed:', error);
    throw error;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log('✨ Seed completado');
  });
