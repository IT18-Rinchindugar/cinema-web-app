import { PriceAgeType } from "./movie";

export type bookingSeatType = {
  id: string;
  seatName: string;
  isAvailable: boolean;
  age: PriceAgeType;
  updatedAt: string;
  createdAt: string;
};

export type BookingType = {
  id: number;
  showtimeId: number;
  amount: string;
  paymentExpireAt: string;
  paymentStatus: "PENDING";
  username: string;
  phoneNumber: string;
  email: string;
  deviceToken: string;
  bookingSeats: bookingSeatType[];
  updatedAt: string;
  createdAt: string;
  code: string;
};

export type QpayUrl = {
  name: string;
  description: string;
  logo: string;
  link: string;
};

export type PaymentResponseType = {
  invoice_id: string;
  qr_text: string;
  qr_image: string;
  qPay_shortUrl: string;
  urls: QpayUrl[];
};

export type PaymentType = {
  uuid: string;
  amount: string;
  response: PaymentResponseType;
};

export type OrderType = {
  booking: BookingType;
  payment: PaymentType;
};
