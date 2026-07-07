import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { YusufxonService } from './yusufxon.service';
import { CreateYusufxonDto } from './dto/create-yusufxon.dto';
import { UpdateYusufxonDto } from './dto/update-yusufxon.dto';

@Controller('yusufxon')
export class YusufxonController {
  constructor(private readonly yusufxonService: YusufxonService) {}

  @Post()
  create(@Body() createYusufxonDto: CreateYusufxonDto) {
    return this.yusufxonService.create(createYusufxonDto);
  }

  @Get()
  findAll() {
    return this.yusufxonService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.yusufxonService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateYusufxonDto: UpdateYusufxonDto) {
    return this.yusufxonService.update(+id, updateYusufxonDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.yusufxonService.remove(+id);
  }
}
