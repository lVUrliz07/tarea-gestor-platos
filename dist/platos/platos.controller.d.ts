import { PlatosService } from './platos.service';
import { CreatePlatoDto } from './dto/create-plato.dto';
import { UpdatePlatoDto } from './dto/update-plato.dto';
export declare class PlatosController {
    private readonly platosService;
    constructor(platosService: PlatosService);
    create(dto: CreatePlatoDto): import(".prisma/client").Prisma.Prisma__PlatoClient<{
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
        category?: string;
        available?: string;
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
    findOne(id: string): Promise<{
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
    update(id: string, dto: UpdatePlatoDto): Promise<{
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
    remove(id: string): Promise<{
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
