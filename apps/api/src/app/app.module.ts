import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { SalesModule } from './sales/sales.module';
import { InventoryModule } from './inventory/inventory.module';
import { CustomersModule } from './customers/customers.module';
import { ReportsModule } from './reports/reports.module';
import { ConfigAppModule } from './config/config.module';
// Extensiones verticales
import { FarmaciaModule } from './vertical-extensions/farmacia/farmacia.module';
import { ComidaModule } from './vertical-extensions/comida/comida.module';
import { FerreteriaModule } from './vertical-extensions/ferreteria/ferreteria.module';
import { RopaModule } from './vertical-extensions/ropa/ropa.module';
import { ZapatosModule } from './vertical-extensions/zapatos/zapatos.module';

@Module({
  imports: [
    // Configuración global desde .env
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Base de datos
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5432),
        username: config.get<string>('DB_USERNAME', 'pos_user'),
        password: config.get<string>('DB_PASSWORD', 'pos_password'),
        database: config.get<string>('DB_DATABASE', 'pos_db'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        migrations: [__dirname + '/../../migrations/*{.ts,.js}'],
        synchronize: config.get<boolean>('DB_SYNCHRONIZE', false),
        logging: config.get<boolean>('DB_LOGGING', false),
        ssl: config.get('NODE_ENV') === 'production'
          ? { rejectUnauthorized: false }
          : false,
      }),
    }),

    // Módulos del dominio
    AuthModule,
    ProductsModule,
    SalesModule,
    InventoryModule,
    CustomersModule,
    ReportsModule,
    ConfigAppModule,

    // Extensiones verticales
    FarmaciaModule,
    ComidaModule,
    FerreteriaModule,
    RopaModule,
    ZapatosModule,
  ],
})
export class AppModule {}
