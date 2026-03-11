import { useState } from 'react'
import type { FormEvent } from 'react'
import {
  Badge,
  Button,
  Card,
  Col,
  Container,
  FloatingLabel,
  Form,
  ListGroup,
  Row,
  Stack,
} from 'react-bootstrap'
import './App.css'

type Expense = {
  id: number
  amount: number
  tag: string
  createdAt: string
}

const currencyFormatter = new Intl.NumberFormat('it-IT', {
  style: 'currency',
  currency: 'EUR',
})

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [amount, setAmount] = useState('')
  const [tag, setTag] = useState('')
  const [error, setError] = useState('')

  const weeklyBudget = 210
  const totalExpenses = expenses.reduce((total, expense) => total + expense.amount, 0)
  const remainingBudget = weeklyBudget - totalExpenses
  const expensesByTag = Array.from(
    expenses.reduce((groups, expense) => {
      const normalizedTag = expense.tag.toLocaleLowerCase('it-IT')
      const currentGroup = groups.get(normalizedTag)

      groups.set(normalizedTag, {
        tag: currentGroup?.tag ?? expense.tag,
        total: (currentGroup?.total ?? 0) + expense.amount,
      })

      return groups
    }, new Map<string, { tag: string; total: number }>()),
  )
    .map(([, group]) => group)
    .sort((left, right) => right.total - left.total)
  const tagSuggestions = expensesByTag.map((group) => group.tag)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const parsedAmount = Number(amount)
    const trimmedTag = tag.trim()

    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Enter an amount greater than zero.')
      return
    }

    if (!trimmedTag) {
      setError('Add a tag so the expense is easy to recognize.')
      return
    }

    setExpenses((currentExpenses) => [
      {
        id: Date.now(),
        amount: parsedAmount,
        tag: trimmedTag,
        createdAt: new Date().toISOString(),
      },
      ...currentExpenses,
    ])
    setAmount('')
    setTag('')
    setError('')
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
                            setAmount(event.target.value)
                            if (error) {
                              setError('')
                            }
                          }}
                        />
                      </FloatingLabel>

                      <FloatingLabel
                        controlId="expenseTag"
                        label="Tag or short description"
                      >
                        <Form.Control
                          autoComplete="off"
                          list="expense-tag-suggestions"
                          placeholder="Tag or short description"
                          type="text"
                          value={tag}
                          onChange={(event) => {
                            setTag(event.target.value)
                            if (error) {
                              setError('')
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
                                  setTag(suggestion)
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
            <Card className="app-card h-100">
              <Card.Body className="p-4">
                <div className="metric-tile h-100">
                  <div className="metric-label">Weekly budget remaining</div>
                  <div
                    className={[
                      'metric-value',
                      remainingBudget < 0 ? 'metric-value-negative' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {currencyFormatter.format(remainingBudget)}
                  </div>
                  <div className="metric-breakdown">
                    <div>
                      <span className="metric-breakdown-label">Weekly budget</span>
                      <span className="metric-breakdown-value">
                        {currencyFormatter.format(weeklyBudget)}
                      </span>
                    </div>
                    <div>
                      <span className="metric-breakdown-label">Total expenses</span>
                      <span className="metric-breakdown-value">
                        {currencyFormatter.format(totalExpenses)}
                      </span>
                    </div>
                  </div>
                  <div className="metric-hint">
                    Each new expense is subtracted from the weekly budget.
                  </div>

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
                                    100,
                                  )}%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="tag-summary-empty">
                        Add expenses to see spending grouped by tag.
                      </div>
                    )}
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={12}>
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
                          <div className="expense-value">
                            {currencyFormatter.format(expense.amount)}
                          </div>
                        </div>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                ) : (
                  <div className="empty-state">
                    Your recent expenses will appear here in reverse chronological
                    order.
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default App
