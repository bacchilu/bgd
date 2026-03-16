import React from 'react';
import {ListGroup} from 'react-bootstrap';

import type {Expense} from './expense.ts';
import {AppCard} from './ui/index.ts';

type ActivityCardProps = {
    expenses: Expense[];
    currencyFormatter: Intl.NumberFormat;
    dateFormatter: Intl.DateTimeFormat;
};

export const ActivityCard: React.FC<ActivityCardProps> = function ({expenses, currencyFormatter, dateFormatter}) {
    return (
        <AppCard>
            <div className="section-heading">
                <div>
                    <div className="metric-label">Activity</div>
                    <h2 className="h4 mb-0">Recent expenses</h2>
                </div>
            </div>

            {expenses.length ? (
                <ListGroup variant="flush">
                    {expenses.map((expense) => (
                        <ListGroup.Item
                            className="expense-row px-0 py-3"
                            key={`${expense.createdAt}-${expense.tag}-${expense.amount}`}
                        >
                            <div className="d-flex justify-content-between gap-3">
                                <div>
                                    <div className="fw-semibold">{expense.tag}</div>
                                    <div className="timestamp">{dateFormatter.format(new Date(expense.createdAt))}</div>
                                </div>
                                <div className="expense-value">{currencyFormatter.format(expense.amount)}</div>
                            </div>
                        </ListGroup.Item>
                    ))}
                </ListGroup>
            ) : (
                <div className="empty-state">Your recent expenses will appear here in reverse chronological order.</div>
            )}
        </AppCard>
    );
};
