import { Module } from '@nestjs/common';
import { YusufxonService } from './yusufxon.service';
import { YusufxonController } from './yusufxon.controller';

@Module({
  controllers: [YusufxonController],
  providers: [YusufxonService],
})
export class YusufxonModule {}
