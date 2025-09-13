"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const getLogLevels = () => {
    const env = process.env.NODE_ENV || 'development';
    return env === 'production'
        ? ['error', 'warn', 'log']
        : ['error', 'warn', 'log', 'debug', 'verbose'];
};
const shutdown = async (server, logger) => {
    logger.warn('Recibida señal de apagado. Cerrando servidor...');
    try {
        await server.close();
        logger.log('Servidor cerrado correctamente');
        process.exit(0);
    }
    catch (error) {
        logger.error('Error al cerrar el servidor:', error);
        process.exit(1);
    }
};
async function bootstrap() {
    const logger = new common_1.Logger('Bootstrap');
    try {
        const app = await core_1.NestFactory.create(app_module_1.AppModule, {
            logger: getLogLevels(),
            abortOnError: false,
        });
        app.enableCors({
            origin: process.env.CORS_ORIGIN?.split(',') || '*',
            methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
            allowedHeaders: 'Content-Type, Accept, Authorization',
            credentials: true,
        });
        app.useGlobalPipes(new common_1.ValidationPipe({
            whitelist: true,
            transform: true,
            transformOptions: {
                enableImplicitConversion: true,
            },
            disableErrorMessages: process.env.NODE_ENV === 'production',
        }));
        app.setGlobalPrefix('api');
        const port = parseInt(process.env.PORT || '3000', 10);
        const server = await app.listen(port, '0.0.0.0');
        logger.log(`🚀 Servidor ejecutándose en: http://localhost:${port}`);
        logger.log(`🌍 Entorno: ${process.env.NODE_ENV || 'development'}`);
        logger.log(`📅 ${new Date().toLocaleString()}`);
        process.on('SIGTERM', () => shutdown(server, logger));
        process.on('SIGINT', () => shutdown(server, logger));
    }
    catch (error) {
        logger.error('Error crítico durante el inicio:', error);
        process.exit(1);
    }
}
process.on('uncaughtException', (error) => {
    console.error('Excepción no capturada:', error);
});
process.on('unhandledRejection', (reason, promise) => {
    console.error('Promesa rechazada no manejada en:', promise, 'razón:', reason);
});
bootstrap().catch(err => {
    console.error('Error al iniciar la aplicación:', err);
    process.exit(1);
});
//# sourceMappingURL=main.js.map