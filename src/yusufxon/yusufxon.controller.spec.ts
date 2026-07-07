import { Test, TestingModule } from '@nestjs/testing';
import { YusufxonController } from './yusufxon.controller';
import { YusufxonService } from './yusufxon.service';

describe('YusufxonController', () => {
  let controller: YusufxonController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [YusufxonController],
      providers: [YusufxonService],
    }).compile();

    controller = module.get<YusufxonController>(YusufxonController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
