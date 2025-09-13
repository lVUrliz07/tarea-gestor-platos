import { Controller, Get, Post, Body, Param, Delete, Put, Query, UseGuards } from '@nestjs/common';
import { PlatosService } from './platos.service';
import { CreatePlatoDto } from './dto/create-plato.dto';
import { UpdatePlatoDto } from './dto/update-plato.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('platos')
export class PlatosController {
  constructor(private readonly platosService: PlatosService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  create(@Body() dto: CreatePlatoDto) {
    return this.platosService.create(dto);
  }

  @Get()
  findAll(@Query() query: { category?: string; available?: string }) {
    return this.platosService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.platosService.findOne(Number(id));
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  update(@Param('id') id: string, @Body() dto: UpdatePlatoDto) {
    return this.platosService.update(Number(id), dto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  remove(@Param('id') id: string) {
    return this.platosService.remove(Number(id));
  }
}
