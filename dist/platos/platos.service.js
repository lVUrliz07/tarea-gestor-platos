"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlatosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PlatosService = class PlatosService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(data) {
        return this.prisma.plato.create({ data });
    }
    async findAll(query) {
        const page = Number(query.page || 1);
        const size = Number(query.size || 10);
        const skip = (page - 1) * size;
        const where = { deletedAt: null };
        if (query.search) {
            where.OR = [
                { name: { contains: query.search, mode: 'insensitive' } },
                { description: { contains: query.search, mode: 'insensitive' } },
            ];
        }
        if (query.category)
            where.category = query.category;
        const [items, total] = await Promise.all([
            this.prisma.plato.findMany({ where, skip, take: size, orderBy: { createdAt: 'desc' } }),
            this.prisma.plato.count({ where }),
        ]);
        return { items, total, page, size };
    }
    async findOne(id) {
        const plato = await this.prisma.plato.findFirst({ where: { id, deletedAt: null } });
        if (!plato)
            throw new common_1.NotFoundException('Plato no encontrado');
        return plato;
    }
    async update(id, data) {
        await this.findOne(id);
        return this.prisma.plato.update({ where: { id }, data });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.plato.update({ where: { id }, data: { deletedAt: new Date() } });
    }
};
exports.PlatosService = PlatosService;
exports.PlatosService = PlatosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PlatosService);
//# sourceMappingURL=platos.service.js.map