export type OrderState =
  | 'PENDING'
  | 'IN_PROGRESS'
  | 'READY'
  | 'DELIVERED';

export interface Order {
  id: string;
  state: OrderState;
  items: any[];
}
