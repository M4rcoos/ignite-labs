import { Module } from '@nestjs/common';
import { NotificationsController } from './controller/notifications.controller';
import { SendNotification } from 'src/application/use-cases/send-notification';
import { DataBaseModule } from '../database/database.module';

@Module({
  imports: [DataBaseModule],
  controllers: [NotificationsController],
  providers: [SendNotification],
})
export class httpModule {}
