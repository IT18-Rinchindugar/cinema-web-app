import { OrderType } from "@/types/modules/payment";
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
} from "react";

export type PaymentContextType = {
  order?: OrderType;
  loading: boolean;
  onBooking: (order: OrderType) => void;
};

export const defaultSessionState: PaymentContextType = {
  order: undefined,
  loading: false,
  onBooking: (order: OrderType) => undefined,
};

export const PaymentContext =
  createContext<PaymentContextType>(defaultSessionState);

export function getOrder() {
  if (!process.browser) return null;
  return localStorage.getItem("order");
}

export function PaymentProvider({ children }: { children: React.ReactChild }) {
  const [order, setOrder] = useState<OrderType>();
  const [loading, setLoading] = useState(true);

  const onBooking = (data: OrderType) => {
    setOrder(data);
    localStorage.setItem("order", JSON.stringify(data));
  };

  useEffect(() => {
    async function loadUserFromCookies() {
      setLoading(true);
      const data = getOrder();
      if (data) {
        setOrder(JSON.parse(data));
      }

      setLoading(false);
    }
    loadUserFromCookies();
    loadUserFromCookies();
  }, []);

  const values = useMemo(
    () => ({ order, loading, onBooking }),
    [order, loading]
  );

  return (
    <PaymentContext.Provider value={values}>{children}</PaymentContext.Provider>
  );
}

export const usePayment = () => useContext(PaymentContext);
