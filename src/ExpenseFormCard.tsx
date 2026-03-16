import React from 'react';
import {Button, Card, FloatingLabel, Form, Stack} from 'react-bootstrap';

type ExpenseFormCardProps = {
    amount: string;
    tag: string;
    error: string;
    tagSuggestions: string[];
    onSubmit: React.SubmitEventHandler<HTMLFormElement>;
    onAmountChange: React.ChangeEventHandler<HTMLInputElement>;
    onTagChange: React.ChangeEventHandler<HTMLInputElement>;
    onSelectTag: (tag: string) => void;
};

export const ExpenseFormCard: React.FC<ExpenseFormCardProps> = function ({
    amount,
    tag,
    error,
    tagSuggestions,
    onSubmit,
    onAmountChange,
    onTagChange,
    onSelectTag,
}) {
    return (
        <Card className="app-card h-100">
            <Card.Body className="p-4">
                <Stack gap={4}>
                    <div>
                        <div className="metric-label">New expense</div>
                    </div>

                    <Form noValidate onSubmit={onSubmit}>
                        <Stack gap={3}>
                            <FloatingLabel controlId="expenseAmount" label="Expense amount">
                                <Form.Control
                                    autoFocus
                                    min="0.01"
                                    placeholder="Expense amount"
                                    step="0.01"
                                    type="number"
                                    value={amount}
                                    onChange={onAmountChange}
                                />
                            </FloatingLabel>

                            <FloatingLabel controlId="expenseTag" label="Tag or short description">
                                <Form.Control
                                    autoComplete="off"
                                    list="expense-tag-suggestions"
                                    placeholder="Tag or short description"
                                    type="text"
                                    value={tag}
                                    onChange={onTagChange}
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
                                                    onSelectTag(suggestion);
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
