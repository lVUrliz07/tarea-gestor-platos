import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePlatoDto } from './dto/create-plato.dto';
import { UpdatePlatoDto } from './dto/update-plato.dto';

@Injectable()
export class PlatosService {
  constructor(private prisma: PrismaService) {}

  create(data: CreatePlatoDto) {
    return this.prisma.plato.create({ data });
  }

  async findAll(query: { page?: number; size?: number; search?: string; category?: string }) {
    const page = Number(query.page || 1);
    const size = Number(query.size || 10);
    const skip = (page - 1) * size;

    const where: any = { deletedAt: null };

    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }
    if (query.category) where.category = query.category;

    const [items, total] = await Promise.all([
      this.prisma.plato.findMany({ where, skip, take: size, orderBy: { createdAt: 'desc' } }),
      this.prisma.plato.count({ where }),
    ]);

    return { items, total, page, size };
  }

  async findOne(id: number) {
    const plato = await this.prisma.plato.findFirst({ where: { id, deletedAt: null } });
    if (!plato) throw new NotFoundException('Plato no encontrado');
    return plato;
  }

  async update(id: number, data: UpdatePlatoDto) {
    await this.findOne(id);
    return this.prisma.plato.update({ where: { id }, data });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.plato.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
