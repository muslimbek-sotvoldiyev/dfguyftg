import { PartialType } from '@nestjs/mapped-types';
import { CreateYusufxonDto } from './create-yusufxon.dto';

export class UpdateYusufxonDto extends PartialType(CreateYusufxonDto) {}
