import React from 'react';
import {Badge, Card, ListGroup} from 'react-bootstrap';

import type {Expense} from './expense.ts';

type ActivityCardProps = {
    expenses: Expense[];
    currencyFormatter: Intl.NumberFormat;
    dateFormatter: Intl.DateTimeFormat;
};

export const ActivityCard: React.FC<ActivityCardProps> = function ({expenses, currencyFormatter, dateFormatter}) {
    return (
        <Card className="app-card h-100">
            <Card.Body className="p-4">
                <div className="section-heading">
                    <div>
                        <div className="eyebrow">Activity</div>
                        <h2 className="h4 mb-0">Recent expenses</h2>
                    </div>
                    <Badge className="count-badge">
                        {expenses.length} {expenses.length === 1 ? 'item' : 'items'}
                    </Badge>
                </div>

                {expenses.length ? (
                    <ListGroup variant="flush">
                        {expenses.map((expense) => (
                            <ListGroup.Item className="expense-row px-0 py-3" key={expense.id}>
                                <div className="d-flex justify-content-between gap-3">
                                    <div>
                                        <div className="fw-semibold">{expense.tag}</div>
                                        <div className="timestamp">
                                            {dateFormatter.format(new Date(expense.createdAt))}
                                        </div>
                                    </div>
                                    <div className="expense-value">{currencyFormatter.format(expense.amount)}</div>
                                </div>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                ) : (
                    <div className="empty-state">
                        Your recent expenses will appear here in reverse chronological order.
                    </div>
                )}
            </Card.Body>
        </Card>
    );
};
