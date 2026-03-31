export interface Transaction {
  id: string;
  description: string;
  date: string;
  amount: number;
  status: "Completed" | "Pending" | "Failed";
  type: "income" | "expense";
  category: string;
}

export interface StatCardData {
  title: string;
  value: string;
  change: number;
  isPositive: boolean;
  icon: string;
}

export const stats: StatCardData[] = [
  {
    title: "Total Balance",
    value: "$42,560.80",
    change: 12.5,
    isPositive: true,
    icon: "Wallet",
  },
  {
    title: "Kuman Token",
    value: "1,240.50 KMN",
    change: 8.2,
    isPositive: true,
    icon: "Coins",
  },
  {
    title: "Monthly Expenses",
    value: "$3,120.40",
    change: -2.4,
    isPositive: false,
    icon: "CreditCard",
  },
  {
    title: "Staking APY",
    value: "14.2%",
    change: 0.5,
    isPositive: true,
    icon: "Zap",
  },
];

export const chartData = [
  { name: "Jan", income: 4000, expense: 2400 },
  { name: "Feb", income: 3000, expense: 1398 },
  { name: "Mar", income: 2000, expense: 9800 },
  { name: "Apr", income: 2780, expense: 3908 },
  { name: "May", income: 1890, expense: 4800 },
  { name: "Jun", income: 2390, expense: 3800 },
  { name: "Jul", income: 3490, expense: 4300 },
];

export const transactions: Transaction[] = [
  {
    id: "TX-1024",
    description: "Cloud Hosting - AWS",
    date: "2024-03-24",
    amount: -120.50,
    status: "Completed",
    type: "expense",
    category: "Software",
  },
  {
    id: "TX-1025",
    description: "Salary Payment",
    date: "2024-03-22",
    amount: 5000.00,
    status: "Completed",
    type: "income",
    category: "Income",
  },
  {
    id: "TX-1026",
    description: "Starbucks Coffee",
    date: "2024-03-21",
    amount: -5.40,
    status: "Completed",
    type: "expense",
    category: "Food",
  },
  {
    id: "TX-1027",
    description: "Freelance Project",
    date: "2024-03-20",
    amount: 1200.00,
    status: "Pending",
    type: "income",
    category: "Income",
  },
  {
    id: "TX-108",
    description: "Netflix Subscription",
    date: "2024-03-19",
    amount: -15.99,
    status: "Completed",
    type: "expense",
    category: "Entertainment",
  },
];
