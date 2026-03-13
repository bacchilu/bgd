import './App.css';

import React from 'react';
import {Button, Card, Col, Container, FloatingLabel, Form, Row, Stack} from 'react-bootstrap';

import {ActivityCard} from './ActivityCard.tsx';
import {BudgetSummaryCard} from './BudgetSummaryCard.tsx';
import type {Expense, ExpenseTagGroup} from './expense.ts';

const currencyFormatter = new Intl.NumberFormat('it-IT', {style: 'currency', currency: 'EUR'});
const dateFormatter = new Intl.DateTimeFormat('en-US', {dateStyle: 'medium', timeStyle: 'short'});

const App = function () {
    const [expenses, setExpenses] = React.useState<Expense[]>([]);
    const [amount, setAmount] = React.useState('');
    const [tag, setTag] = React.useState('');
    const [error, setError] = React.useState('');

    const weeklyBudget = 210;
    const totalExpenses = expenses.reduce((total, expense) => total + expense.amount, 0);
    const remainingBudget = weeklyBudget - totalExpenses;
    const expensesByTag = Array.from(
        expenses.reduce((groups, expense) => {
            const normalizedTag = expense.tag.toLocaleLowerCase('it-IT');
            const currentGroup = groups.get(normalizedTag);

            groups.set(normalizedTag, {
                tag: currentGroup?.tag ?? expense.tag,
                total: (currentGroup?.total ?? 0) + expense.amount,
            });

            return groups;
        }, new Map<string, ExpenseTagGroup>())
    )
        .map(([, group]) => group)
        .sort((left, right) => right.total - left.total);
    const tagSuggestions = expensesByTag.map((group) => group.tag);

    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const parsedAmount = Number(amount);
        const trimmedTag = tag.trim();

        if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
            setError('Enter an amount greater than zero.');
            return;
        }

        if (!trimmedTag) {
            setError('Add a tag so the expense is easy to recognize.');
            return;
        }

        setExpenses((currentExpenses) => [
            {
                id: Date.now(),
                amount: parsedAmount,
                tag: trimmedTag,
                createdAt: new Date().toISOString(),
            },
            ...currentExpenses,
        ]);
        setAmount('');
        setTag('');
        setError('');
    }

    return (
        <div className="dashboard-shell">
            <Container className="dashboard-container py-4 py-lg-5">
                <Row className="g-4">
                    <Col lg={5}>
                        <Card className="app-card h-100">
                            <Card.Body className="p-4">
                                <Stack gap={4}>
                                    <div>
                                        <div className="eyebrow">New expense</div>
                                    </div>

                                    <Form noValidate onSubmit={handleSubmit}>
                                        <Stack gap={3}>
                                            <FloatingLabel controlId="expenseAmount" label="Expense amount">
                                                <Form.Control
                                                    autoFocus
                                                    min="0.01"
                                                    placeholder="Expense amount"
                                                    step="0.01"
                                                    type="number"
                                                    value={amount}
                                                    onChange={(event) => {
                                                        setAmount(event.target.value);
                                                        if (error) {
                                                            setError('');
                                                        }
                                                    }}
                                                />
                                            </FloatingLabel>

                                            <FloatingLabel controlId="expenseTag" label="Tag or short description">
                                                <Form.Control
                                                    autoComplete="off"
                                                    list="expense-tag-suggestions"
                                                    placeholder="Tag or short description"
                                                    type="text"
                                                    value={tag}
                                                    onChange={(event) => {
                                                        setTag(event.target.value);
                                                        if (error) {
                                                            setError('');
                                                        }
                                                    }}
                                                />
                                            </FloatingLabel>
                                            <datalist id="expense-tag-suggestions">
                                                {tagSuggestions.map((suggestion) => (
                                                    <option key={suggestion} value={suggestion} />
                                                ))}
                                            </datalist>

                                            {error ? (
                                                <div className="text-danger small">{error}</div>
                                            ) : tagSuggestions.length ? (
                                                <div className="tag-picker">
                                                    <div className="tag-picker-list">
                                                        {tagSuggestions.map((suggestion) => (
                                                            <button
                                                                className={[
                                                                    'tag-chip',
                                                                    tag === suggestion ? 'tag-chip-active' : '',
                                                                ]
                                                                    .filter(Boolean)
                                                                    .join(' ')}
                                                                key={suggestion}
                                                                type="button"
                                                                onClick={() => {
                                                                    setTag(suggestion);
                                                                }}
                                                            >
                                                                {suggestion}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            ) : null}

                                            <div className="d-grid">
                                                <Button className="submit-button" size="lg" type="submit">
                                                    Save expense
                                                </Button>
                                            </div>
                                        </Stack>
                                    </Form>
                                </Stack>
                            </Card.Body>
                        </Card>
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
