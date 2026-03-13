import React from 'react';
import {Card} from 'react-bootstrap';

import type {ExpenseTagGroup} from './expense.ts';

type BudgetSummaryCardProps = {
    weeklyBudget: number;
    totalExpenses: number;
    remainingBudget: number;
    expensesByTag: ExpenseTagGroup[];
    currencyFormatter: Intl.NumberFormat;
};

export const BudgetSummaryCard: React.FC<BudgetSummaryCardProps> = function ({
    weeklyBudget,
    totalExpenses,
    remainingBudget,
    expensesByTag,
    currencyFormatter,
}) {
    return (
        <Card className="app-card h-100">
            <Card.Body className="p-4">
                <div className="metric-tile h-100">
                    <div className="metric-label">Weekly budget remaining</div>
                    <div
                        className={['metric-value', remainingBudget < 0 ? 'metric-value-negative' : '']
                            .filter(Boolean)
                            .join(' ')}
                    >
                        {currencyFormatter.format(remainingBudget)}
                    </div>
                    <div className="metric-breakdown">
                        <div>
                            <span className="metric-breakdown-label">Weekly budget</span>
                            <span className="metric-breakdown-value">{currencyFormatter.format(weeklyBudget)}</span>
                        </div>
                        <div>
                            <span className="metric-breakdown-label">Total expenses</span>
                            <span className="metric-breakdown-value">{currencyFormatter.format(totalExpenses)}</span>
                        </div>
                    </div>
                    <div className="metric-hint">Each new expense is subtracted from the weekly budget.</div>

                    <div className="tag-summary">
                        <div className="tag-summary-title">Expenses by tag</div>
                        {expensesByTag.length ? (
                            <div className="tag-summary-list">
                                {expensesByTag.map((group) => (
                                    <div className="tag-summary-row" key={group.tag}>
                                        <div className="tag-summary-header">
                                            <span className="tag-summary-name">{group.tag}</span>
                                            <span className="tag-summary-amount">
                                                {currencyFormatter.format(group.total)}
                                            </span>
                                        </div>
                                        <div className="tag-summary-track">
                                            <div
                                                className="tag-summary-fill"
                                                style={{
                                                    width: `${Math.min(
                                                        totalExpenses > 0 ? (group.total / totalExpenses) * 100 : 0,
                                                        100
                                                    )}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="tag-summary-empty">Add expenses to see spending grouped by tag.</div>
                        )}
                    </div>
                </div>
            </Card.Body>
        </Card>
    );
};
