import './App.css';

import {Col, Container, Row} from 'react-bootstrap';

import {ActivityCard} from './ActivityCard.tsx';
import {BudgetSummaryCard} from './BudgetSummaryCard.tsx';
import {ExpenseFormCard} from './ExpenseFormCard.tsx';
import {useExpenses} from './expense.ts';

const currencyFormatter: Intl.NumberFormat = new Intl.NumberFormat('it-IT', {style: 'currency', currency: 'EUR'});
const dateFormatter: Intl.DateTimeFormat = new Intl.DateTimeFormat('en-US', {dateStyle: 'medium', timeStyle: 'short'});
const weeklyBudget: number = 210;

const App = function () {
    const {data: expenses, total: totalExpenses, byTag: expensesByTag, mutate} = useExpenses();

    const remainingBudget: number = weeklyBudget - totalExpenses;

    const handleCreateExpense = function (parsedAmount: number, trimmedTag: string) {
        mutate.add(parsedAmount, trimmedTag);
    };

    return (
        <div className="dashboard-shell">
            <Container className="dashboard-container py-4 py-lg-5">
                <Row className="g-4">
                    <Col lg={5}>
                        <ExpenseFormCard expensesByTag={expensesByTag} onSubmitExpense={handleCreateExpense} />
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
