import s from "./Riders.module.scss";
import Rider from "@/bases/Rider";
import { useRiders } from "@/contexts/Riders.context";

export default function Riders() {
  const { riders } = useRiders();

  return (
    <section className={s["pk-riders__container"]}>
      <div className={s["pk-riders"]}>
        <h3>Riders:</h3>

        {riders.length === 0 && (
          <p className={s["pk-riders__empty"]}>
            No hay riders esperando pedidos
          </p>
        )}

        {riders.map((rider, index) => (
          <Rider key={index} {...rider} />
        ))}
      </div>
    </section>
  );
}
