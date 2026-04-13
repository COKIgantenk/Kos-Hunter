import { Module } from '@nestjs/common';
import { KosModule } from './kos/kos.module';
import { BookingModule } from './booking/booking.module';

@Module({
  imports: [KosModule, BookingModule],
})
export class AppModule {}