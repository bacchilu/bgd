import React from 'react';
import {Button, Card, FloatingLabel, Form, Stack} from 'react-bootstrap';

import type {ExpenseTagGroup} from './expense.ts';

const validateExpenseInput = function (amount: string, tag: string): [number, string] {
    const parsedAmount: number = Number(amount);
    const trimmedTag: string = tag.trim();

    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) throw new Error('Enter an amount greater than zero.');
    if (trimmedTag.length === 0) throw new Error('Add a tag so the expense is easy to recognize.');

    return [parsedAmount, trimmedTag];
};

type ExpenseFormCardProps = {
    expensesByTag: ExpenseTagGroup[];
    onSubmitExpense: (amount: number, tag: string) => void;
};

export const ExpenseFormCard: React.FC<ExpenseFormCardProps> = function ({expensesByTag, onSubmitExpense}) {
    const [amount, setAmount] = React.useState('');
    const [tag, setTag] = React.useState('');
    const [error, setError] = React.useState('');

    const tagSuggestions: string[] = expensesByTag.map((group: ExpenseTagGroup) => group.tag);

    const handleSubmit = function (e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            const [parsedAmount, trimmedTag] = validateExpenseInput(amount, tag);
            onSubmitExpense(parsedAmount, trimmedTag);
            setAmount('');
            setTag('');
            setError('');
        } catch (error: unknown) {
            setError(error instanceof Error ? error.message : 'Unable to save expense.');
        }
    };

    const handleAmountChange = function (e: React.ChangeEvent<HTMLInputElement>) {
        setAmount(e.target.value);
        if (error) setError('');
    };

    const handleTagChange = function (e: React.ChangeEvent<HTMLInputElement>) {
        setTag(e.target.value);
        if (error) setError('');
    };

    return (
        <Card className="app-card h-100">
            <Card.Body className="p-4">
                <Stack gap={4}>
                    <div>
                        <div className="metric-label">New expense</div>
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
                                    onChange={handleAmountChange}
                                />
                            </FloatingLabel>

                            <FloatingLabel controlId="expenseTag" label="Tag or short description">
                                <Form.Control
                                    autoComplete="off"
                                    list="expense-tag-suggestions"
                                    placeholder="Tag or short description"
                                    type="text"
                                    value={tag}
                                    onChange={handleTagChange}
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
                                                className={['tag-chip', tag === suggestion ? 'tag-chip-active' : '']
                                                    .filter(Boolean)
                                                    .join(' ')}
                                                key={suggestion}
                                                type="button"
                                                onClick={() => {
                                                    setTag(suggestion);
                                                    if (error) setError('');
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
    );
};
