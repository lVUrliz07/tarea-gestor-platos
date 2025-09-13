import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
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

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private prisma: PrismaService, 
    private jwtService: JwtService
  ) {}

  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      // Buscar usuario por email
      const user = await this.prisma.user.findUnique({ 
        where: { email },
        select: {
          id: true,
          email: true,
          password: true,
          role: true,
          createdAt: true
        }
      });

      // Validar que el usuario exista
      if (!user) {
        this.logger.warn(`Intento de inicio de sesión fallido para el email: ${email}`);
        throw new UnauthorizedException('Credenciales inválidas');
      }

      // Verificar contraseña
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        this.logger.warn(`Contraseña incorrecta para el usuario: ${email}`);
        throw new UnauthorizedException('Credenciales inválidas');
      }

      // Crear payload para el token
      const payload = { 
        email: user.email, 
        sub: user.id, 
        role: user.role
      };

      // Generar token JWT
      const access_token = this.jwtService.sign(payload);

      // Eliminar la contraseña de la respuesta
      const { password: _, ...userWithoutPassword } = user;

      this.logger.log(`Usuario autenticado exitosamente: ${user.email}`);
      
      return {
        access_token,
        user: userWithoutPassword
      };
      
    } catch (error) {
      this.logger.error('Error en el proceso de autenticación:', error instanceof Error ? error.message : 'Error desconocido');
      throw error;
    }
  }
}
