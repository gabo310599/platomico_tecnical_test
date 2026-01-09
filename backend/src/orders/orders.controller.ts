import { Controller, Get, Post, Patch, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  getOrders() {
    return this.ordersService.getOrders();
  }

  @Post()
  createOrder() {
    return this.ordersService.createOrder();
  }

  @Patch(':id/state/:state')
  updateState(
	@Param('id') id: string,
	@Param('state') state: string
  ) {
	return this.ordersService.updateState(id, state);
  }
  
}
