import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
export interface AuthResponse {
    access_token: string;
    user: {
        id: number;
        email: string;
        role: string;
        createdAt: Date;
    };
}
export declare class AuthService {
    private prisma;
    private jwtService;
    private readonly logger;
    constructor(prisma: PrismaService, jwtService: JwtService);
    login(email: string, password: string): Promise<AuthResponse>;
}
