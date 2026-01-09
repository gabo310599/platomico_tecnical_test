import s from "./Kanban.module.scss";
import Column from "../Column";
import { useOrders } from "@/contexts/Orders.context";

export default function Kanban() {
  const { orders } = useOrders();

  const pending = orders.filter((o) => o.state === "PENDING");
  const inProgress = orders.filter((o) => o.state === "IN_PROGRESS");
  const ready = orders.filter((o) => o.state === "READY");

  return (
    <section className={s["pk-kanban"]}>
      <div>
        <Column title="Pendiente" orders={pending} />
        {pending.length === 0 && (
          <p className={s["pk-empty"]}>No hay órdenes pendientes</p>
        )}
      </div>

      <div>
        <Column title="En preparación" orders={inProgress} />
        {inProgress.length === 0 && (
          <p className={s["pk-empty"]}>
            No hay órdenes en preparación
          </p>
        )}
      </div>

      <div>
        <Column title="Listo" orders={ready} />
        {ready.length === 0 && (
          <p className={s["pk-empty"]}>No hay órdenes listas</p>
        )}
      </div>
    </section>
  );
}
