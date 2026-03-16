import React from 'react';

export type Expense = {
    amount: number;
    tag: string;
    createdAt: string;
};

export type ExpenseTagGroup = {
    tag: string;
    total: number;
};

export const useExpenses = function (): {
    data: Expense[];
    total: number;
    byTag: ExpenseTagGroup[];
    mutate: {add: (amount: number, tag: string) => void};
} {
    const [expenses, setExpenses] = React.useState<Expense[]>([]);
    return {
        data: expenses,
        total: expenses.reduce((total: number, expense: Expense) => total + expense.amount, 0),
        byTag: Array.from(
            expenses.reduce((groups: Map<string, ExpenseTagGroup>, expense: Expense) => {
                const normalizedTag: string = expense.tag.toLocaleLowerCase('it-IT');
                const currentGroup: ExpenseTagGroup | undefined = groups.get(normalizedTag);

                groups.set(normalizedTag, {
                    tag: currentGroup?.tag ?? expense.tag,
                    total: (currentGroup?.total ?? 0) + expense.amount,
                });

                return groups;
            }, new Map<string, ExpenseTagGroup>())
        )
            .map(([, group]) => group)
            .sort((left, right) => right.total - left.total),
        mutate: {
            add: (amount: number, tag: string) => {
                setExpenses([{amount, tag, createdAt: new Date().toISOString()}, ...expenses]);
            },
        },
    };
};
