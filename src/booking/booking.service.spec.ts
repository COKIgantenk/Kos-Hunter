import { Injectable } from '@nestjs/common';

@Injectable()
export class BookingService {
  private booking: any[] = [];

  create(data: any) {
    this.booking.push({
      ...data,
      status: 'pending'
    });
    return data;
  }

  findAll() {
    return this.booking;
  }

  updateStatus(index: number, status: string) {
    if (this.booking[index]) {
      this.booking[index].status = status;
      return this.booking[index];
    }
    return { message: 'Data tidak ditemukan' };
  }
}