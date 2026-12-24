export const demoUsers = [
  { id: "admin-1", role: "admin", name: "Amina Yusuf", mobile: "08000000001", password: "Admin123!" },
  { id: "admin-2", role: "admin", name: "KREDITUP Demo Admin", mobile: "9898979798", password: "Admin123!" },
  { id: "customer-1", role: "customer", name: "Daniel Okafor", mobile: "08012345678", password: "Customer123!" },
  { id: "customer-2", role: "customer", name: "Grace Bello", mobile: "08023456789", password: "Customer123!" },
];

export const demoLoans = {
  "customer-1": {
    id: "LN-100248",
    customerId: "customer-1",
    customerName: "Daniel Okafor",
    mobile: "08012345678",
    loanAmount: 250000,
    remainingBalance: 184500,
    dueDate: "2027-01-31",
    status: "Active",
  },
  "customer-2": {
    id: "LN-100249",
    customerId: "customer-2",
    customerName: "Grace Bello",
    mobile: "08023456789",
    loanAmount: 180000,
    remainingBalance: 97000,
    dueDate: "2026-12-30",
    status: "Active",
  },
};

export const demoPayments = {
  "customer-1": [
    { id: "PAY-501", date: "2026-12-10", amount: 15000, method: "Bank transfer", reference: "TRF-DEMO-501" },
    { id: "PAY-500", date: "2026-11-10", amount: 15000, method: "Bank transfer", reference: "TRF-DEMO-500" },
  ],
  "customer-2": [
    { id: "PAY-401", date: "2026-12-05", amount: 12000, method: "Bank transfer", reference: "TRF-DEMO-401" },
  ],
};

export const demoAudit = [];
