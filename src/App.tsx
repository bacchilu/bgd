import './App.css';

import React from 'react';
import {Col, Container, Row} from 'react-bootstrap';

import {ActivityCard} from './ActivityCard.tsx';
import {BudgetSummaryCard} from './BudgetSummaryCard.tsx';
import {ExpenseFormCard} from './ExpenseFormCard.tsx';
import type {Expense, ExpenseTagGroup} from './expense.ts';

const currencyFormatter: Intl.NumberFormat = new Intl.NumberFormat('it-IT', {style: 'currency', currency: 'EUR'});
const dateFormatter: Intl.DateTimeFormat = new Intl.DateTimeFormat('en-US', {dateStyle: 'medium', timeStyle: 'short'});
const weeklyBudget: number = 210;

const App = function () {
    const [expenses, setExpenses] = React.useState<Expense[]>([]);
    const [amount, setAmount] = React.useState('');
    const [tag, setTag] = React.useState('');
    const [error, setError] = React.useState('');

    const totalExpenses: number = expenses.reduce((total: number, expense: Expense) => total + expense.amount, 0);
    const remainingBudget: number = weeklyBudget - totalExpenses;
    const expensesByTag: ExpenseTagGroup[] = Array.from(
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
        .sort((left, right) => right.total - left.total);
    const tagSuggestions: string[] = expensesByTag.map((group) => group.tag);

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const parsedAmount: number = Number(amount);
        const trimmedTag: string = tag.trim();

        if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
            setError('Enter an amount greater than zero.');
            return;
        }

        if (!trimmedTag) {
            setError('Add a tag so the expense is easy to recognize.');
            return;
        }

        setExpenses([
            {id: Date.now(), amount: parsedAmount, tag: trimmedTag, createdAt: new Date().toISOString()},
            ...expenses,
        ]);
        setAmount('');
        setTag('');
        setError('');
    }

    function handleAmountChange(event: React.ChangeEvent<HTMLInputElement>) {
        setAmount(event.target.value);
        if (error) setError('');
    }

    function handleTagChange(event: React.ChangeEvent<HTMLInputElement>) {
        setTag(event.target.value);
        if (error) setError('');
    }

    return (
        <div className="dashboard-shell">
            <Container className="dashboard-container py-4 py-lg-5">
                <Row className="g-4">
                    <Col lg={5}>
                        <ExpenseFormCard
                            amount={amount}
                            error={error}
                            tag={tag}
                            tagSuggestions={tagSuggestions}
                            onAmountChange={handleAmountChange}
                            onSelectTag={setTag}
                            onSubmit={handleSubmit}
                            onTagChange={handleTagChange}
                        />
                    </Col>

                    <Col lg={7}>
                        <BudgetSummaryCard
                            currencyFormatter={currencyFormatter}
                            expensesByTag={expensesByTag}
                            remainingBudget={remainingBudget}
                            totalExpenses={totalExpenses}
                            weeklyBudget={weeklyBudget}
                        />
                    </Col>

                    <Col lg={12}>
                        <ActivityCard
                            currencyFormatter={currencyFormatter}
                            dateFormatter={dateFormatter}
                            expenses={expenses}
                        />
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default App;
