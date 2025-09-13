import { Logger, ValidationPipe, LogLevel } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Configuración de logs
const getLogLevels = (): LogLevel[] => {
  const env = process.env.NODE_ENV || 'development';
  return env === 'production' 
    ? ['error', 'warn', 'log']
    : ['error', 'warn', 'log', 'debug', 'verbose'];
};

// Función para cerrar la aplicación de forma segura
const shutdown = async (server: any, logger: Logger) => {
  logger.warn('Recibida señal de apagado. Cerrando servidor...');
  try {
    await server.close();
    logger.log('Servidor cerrado correctamente');
    process.exit(0);
  } catch (error) {
    logger.error('Error al cerrar el servidor:', error);
    process.exit(1);
  }
};

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  
  try {
    // Crear la aplicación NestJS
    const app = await NestFactory.create(AppModule, {
      logger: getLogLevels(),
      abortOnError: false, // Evita que la aplicación se cierre ante errores
    });
    
    // Configuración global de CORS
    app.enableCors({
      origin: process.env.CORS_ORIGIN?.split(',') || '*',
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
      allowedHeaders: 'Content-Type, Accept, Authorization',
      credentials: true,
    });

    // Configuración global de validación
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
        transformOptions: {
          enableImplicitConversion: true,
        },
        disableErrorMessages: process.env.NODE_ENV === 'production',
      }),
    );

    // Prefijo global para las rutas de la API
    app.setGlobalPrefix('api');

    // Configuración del puerto
    const port = parseInt(process.env.PORT || '3000', 10);
    
    // Iniciar la aplicación
    const server = await app.listen(port, '0.0.0.0');
    
    // Mostrar información de inicio
    logger.log(`🚀 Servidor ejecutándose en: http://localhost:${port}`);
    logger.log(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}`);
    logger.log(`📅 ${new Date().toLocaleString()}`);

    // Manejadores de señales para un cierre limpio
    process.on('SIGTERM', () => shutdown(server, logger));
    process.on('SIGINT', () => shutdown(server, logger));
    
  } catch (error) {
    logger.error('Error crítico durante el inicio:', error);
    process.exit(1);
  }
}

// Manejo de errores no capturados
process.on('uncaughtException', (error) => {
  console.error('Excepción no capturada:', error);
  // No salir del proceso para mantener la aplicación en ejecución
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Promesa rechazada no manejada en:', promise, 'razón:', reason);
  // No salir del proceso para mantener la aplicación en ejecución
});

// Iniciar la aplicación
bootstrap().catch(err => {
  console.error('Error al iniciar la aplicación:', err);
  process.exit(1);
});
