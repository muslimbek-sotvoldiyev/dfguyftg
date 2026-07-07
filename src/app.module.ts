
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { Module } from '@nestjs/common';
import { ProductModule } from './product/product.module';
import { WalletModule } from './wallet/wallet.module';
import { PaymentModule } from './payment/payment.module';
import { OrderModule } from './order/order.module';
import { YusufxonModule } from './yusufxon/yusufxon.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    JwtModule.register({
      global: true,
      secret: process.env.JWT_ACCESS_TOKEN || 'SUPER_SECRET_KEY',
      signOptions: {
        expiresIn: '1h',
      },
    }),

    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '123456',
      database: 'postgres',
      autoLoadModels: true,
      synchronize: true,
      // sync: { force: true },
    }),

    ProductModule,

    WalletModule,
    OrderModule,

    PaymentModule,

    YusufxonModule,

    

  ],
})
export class AppModule {}