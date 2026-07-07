import { Injectable } from '@nestjs/common';
import { CreateYusufxonDto } from './dto/create-yusufxon.dto';
import { UpdateYusufxonDto } from './dto/update-yusufxon.dto';

@Injectable()
export class YusufxonService {
  create(createYusufxonDto: CreateYusufxonDto) {
    return 'This action adds a new yusufxon';
  }

  findAll() {
    return `This action returns all yusufxon`;
  }

  findOne(id: number) {
    return `This action returns a #${id} yusufxon`;
  }

  update(id: number, updateYusufxonDto: UpdateYusufxonDto) {
    return `This action updates a #${id} yusufxon`;
  }

  remove(id: number) {
    return `This action removes a #${id} yusufxon`;
  }
}
