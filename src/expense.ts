export type Expense = {
    id: number;
    amount: number;
    tag: string;
    createdAt: string;
};

export type ExpenseTagGroup = {
    tag: string;
    total: number;
};
