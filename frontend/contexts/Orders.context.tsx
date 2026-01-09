import { Order } from "@/dtos/Order.dto";
import {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export type OrdersContextProps = {
  orders: Array<Order>;
  pickup: (order: Order) => void;
  updateState: (order: Order, state: Order["state"]) => void;
};

export const OrdersContext = createContext<OrdersContextProps>(
  // @ts-ignore
  {}
);

export type OrdersProviderProps = {
  children: ReactNode;
};

const API_URL = "http://localhost:3001/orders";

export function OrdersProvider(props: OrdersProviderProps) {
  const [orders, setOrders] = useState<Array<Order>>([]);

  // Cargar órdenes desde el backend al montar
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error("Error fetching orders", err));
  }, []);

  // Marcar orden como entregada
  const pickup = async (order: Order) => {
    try {
      await fetch(`${API_URL}/${order.id}/state/DELIVERED`, {
        method: "PATCH",
      });

      setOrders((prev) =>
        prev.map((o) =>
          o.id === order.id ? { ...o, state: "DELIVERED" } : o
        )
      );
    } catch (error) {
      console.error("Error picking up order", error);
    }
  };

  // Cambiar estado de una orden
  const updateState = async (
    order: Order,
    state: Order["state"]
  ) => {
    try {
      await fetch(`${API_URL}/${order.id}/state/${state}`, {
        method: "PATCH",
      });

      setOrders((prev) =>
        prev.map((o) =>
          o.id === order.id ? { ...o, state } : o
        )
      );
    } catch (error) {
      console.error("Error updating order state", error);
    }
  };

  const context: OrdersContextProps = {
    orders,
    pickup,
    updateState,
  };

  return (
    <OrdersContext.Provider value={context}>
      {props.children}
    </OrdersContext.Provider>
  );
}

export const useOrders = () => useContext(OrdersContext);
