import { PrismaService } from '../prisma/prisma.service';
import { CreatePlatoDto } from './dto/create-plato.dto';
import { UpdatePlatoDto } from './dto/update-plato.dto';
export declare class PlatosService {
    private prisma;
    constructor(prisma: PrismaService);
    create(data: CreatePlatoDto): import(".prisma/client").Prisma.Prisma__PlatoClient<{
        id: number;
        name: string;
        description: string;
        price: number;
        categoryId: number;
        available: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    findAll(query: {
        page?: number;
        size?: number;
        search?: string;
        category?: string;
    }): Promise<{
        items: {
            id: number;
            name: string;
            description: string;
            price: number;
            categoryId: number;
            available: boolean;
            deletedAt: Date | null;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        size: number;
    }>;
    findOne(id: number): Promise<{
        id: number;
        name: string;
        description: string;
        price: number;
        categoryId: number;
        available: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: number, data: UpdatePlatoDto): Promise<{
        id: number;
        name: string;
        description: string;
        price: number;
        categoryId: number;
        available: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: number): Promise<{
        id: number;
        name: string;
        description: string;
        price: number;
        categoryId: number;
        available: boolean;
        deletedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
