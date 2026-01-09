import {
	ReactNode,
	createContext,
	useContext,
	useEffect,
	useState,
  } from "react";
  import { useOrders } from "./Orders.context";
  import { Rider } from "@/dtos/Rider.dto";
  
  export type RidersContextProps = {
	riders: Array<Rider>;
  };
  
  export const RidersContext = createContext<RidersContextProps>(
	// @ts-ignore
	{}
  );
  
  export type RidersProviderProps = {
	children: ReactNode;
  };
  
  export function RidersProvider(props: RidersProviderProps) {
	const { orders, pickup } = useOrders();
	const [riders, setRiders] = useState<Array<Rider>>([]);
  
	useEffect(() => {
	  const readyOrders = orders.filter(
		(order) => order.state === "READY"
	  );
  
	  const mappedRiders: Rider[] = readyOrders.map((order) => ({
		orderWanted: order.id,
		pickup: () => pickup(order),
	  }));	  
  
	  setRiders(mappedRiders);
	}, [orders, pickup]);
  
	const context = { riders };
  
	return (
	  <RidersContext.Provider value={context}>
		{props.children}
	  </RidersContext.Provider>
	);
  }
  
  export const useRiders = () => useContext(RidersContext);
  