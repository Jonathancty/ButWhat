
export enum Category {
  Food = 'Food',
  Transport = 'Transport',
  Entertainment = 'Entertainment',
  Bills = 'Bills',
  Shopping = 'Shopping',
  Other = 'Other',
}

export interface Expense {
  id: string;
  date: string; // YYYY-MM-DD format
  category: Category;
  amount: number;
  description: string;
}
