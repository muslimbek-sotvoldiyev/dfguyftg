import { Test, TestingModule } from '@nestjs/testing';
import { YusufxonService } from './yusufxon.service';

describe('YusufxonService', () => {
  let service: YusufxonService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [YusufxonService],
    }).compile();

    service = module.get<YusufxonService>(YusufxonService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
