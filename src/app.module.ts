import { Module } from '@nestjs/common';
import { DataBaseModule } from './infra/database/database.module';
import { httpModule } from './infra/http/hhtp.module';

@Module({
  imports: [DataBaseModule, httpModule],
})
export class AppModule {}
