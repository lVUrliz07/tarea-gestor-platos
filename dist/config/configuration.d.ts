declare class EnvironmentVariables {
    NODE_ENV: string;
    PORT: number;
    DATABASE_URL: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN: string;
    CORS_ORIGIN: string;
}
export declare const configuration: () => {
    port: number;
    nodeEnv: string;
    database: {
        url: string;
    };
    jwt: {
        secret: string | undefined;
        expiresIn: string;
    };
    cors: {
        origin: string;
    };
};
export declare const validate: (config: Record<string, unknown>) => EnvironmentVariables;
export {};
