import s from "./Column.module.scss";
import { Order } from "@/dtos/Order.dto";
import classNames from "classnames";
import { useOrders } from "@/contexts/Orders.context";

export type ColumnProps = {
  orders: Array<Order>;
  title: string;
};

export default function Column(props: ColumnProps) {
  const { updateState } = useOrders();

  const nextState = (state: Order["state"]): Order["state"] => {
    switch (state) {
      case "PENDING":
        return "IN_PROGRESS";
      case "IN_PROGRESS":
        return "READY";
      case "READY":
        return "DELIVERED";
      default:
        return state;
    }
  };

  return (
    <div
      className={classNames(
        s["pk-column"],
        props.title === "Pendiente" && s["pk-column--pending"],
        props.title === "En preparación" && s["pk-column--in-progress"],
        props.title === "Listo" && s["pk-column--ready"]
      )}
    >
      <div className={s["pk-column__title"]}>
        <h3>{props.title}</h3>
      </div>

      {props.orders.map((order) => (
        <div
          key={order.id}
          className={s["pk-card"]}
          onClick={() => updateState(order, nextState(order.state))}
        >
          <div>
            <span>
              orden: <b>{order.id.slice(-6)}</b>
            </span>
            <small className={s["pk-card__hint"]}>
              Click para avanzar estado
            </small>
          </div>
        </div>
      ))}
    </div>
  );
}
