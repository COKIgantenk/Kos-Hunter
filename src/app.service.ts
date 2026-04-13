import { Injectable } from '@nestjs/common';

@Injectable()
export class KosService {
  private kos: any[] = [];

  findAll() {
    return this.kos;
  }

  create(data: any) {
    this.kos.push(data);
    return data;
  }
}