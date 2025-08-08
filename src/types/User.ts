export interface User {
  name: {
    first: string;
    last: string;
  };
  role: string;
  email: string;
  phone: string;
  // password: string;
  address: {
    street: string;
    province: string;
    brgy: string;
    city: string;
    postal: string;
    country: string;
  };
}
