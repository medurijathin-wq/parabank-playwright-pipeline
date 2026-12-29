// All data here is fake and for the public ParaBank demo site only.
export interface Customer {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
}

/** Builds a customer with a unique username so tests never collide on the shared demo site. */
export function newCustomer(overrides: Partial<Customer> = {}): Customer {
  const unique = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  return {
    firstName: 'Test',
    lastName: 'Tester',
    street: '1 Demo Street',
    city: 'Chennai',
    state: 'TN',
    zipCode: '600001',
    phone: '9999999999',
    ssn: '123-45-6789',
    username: `pb_${unique}`,
    password: 'Demo@12345',
    ...overrides,
  };
}
