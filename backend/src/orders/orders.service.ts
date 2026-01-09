import { Injectable } from '@nestjs/common';
import { OrdersRepository } from './repository/orders.repository';
import { Order } from './dtos/order.dto';
import { randomUUID } from 'crypto';
import { OrderState } from './dtos/order.dto';

@Injectable()
export class OrdersService {
  private repo = new OrdersRepository();

  getOrders(): Order[] {
    return this.repo.findAll();
  }

  createOrder(): Order {
    const order: Order = {
      id: randomUUID(),
      state: 'PENDING',
      items: [],
    };
    return this.repo.save(order);
  }

  pickupOrder(id: string): Order | undefined {
	return this.repo.update(id, { state: 'DELIVERED' });
  }
  
  updateState(id: string, state: string) {
	const allowedStates: OrderState[] = [
	  'PENDING',
	  'IN_PROGRESS',
	  'READY',
	  'DELIVERED',
	];
  
	if (!allowedStates.includes(state as OrderState)) {
	  return undefined;
	}
  
	return this.repo.update(id, {
	  state: state as OrderState,
	});
  }

}
