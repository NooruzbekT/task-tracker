/**
 Тестирование компонента TaskTable (список задач).
 * Проверяем: рендер задач, фильтрацию, пустое состояние.
 */
import '@testing-library/jest-dom';
import React from 'react';
import { render, screen } from '@testing-library/react';
import TaskTable from '../components/TaskTable';

const noop = () => {};

const TASKS = [
  {
    id: '1', title: 'Fix Login Bug', description: 'Auth fails',
    category: 'Development', priority: 'High', status: 'In Progress',
    dueDate: '2099-12-31', assignee: 'Alice', tags: [],
  },
  {
    id: '2', title: 'Write Tests', description: 'Add unit tests',
    category: 'Development', priority: 'Medium', status: 'Done',
    dueDate: '2099-12-31', assignee: 'Bob', tags: [],
  },
  {
    id: '3', title: 'Design UI', description: 'New design',
    category: 'Design', priority: 'Low', status: 'To-Do',
    dueDate: '2099-12-31', assignee: 'Carol', tags: [],
  },
];

const DEFAULT_PROPS = {
  tasks: TASKS,
  filterStatus: 'All',
  filterCategory: 'All',
  sortField: 'none',
  sortOrder: 'asc',
  onFilterStatus: noop,
  onFilterCategory: noop,
  onSort: noop,
  onStatusChange: noop,
  onEdit: noop,
  onDelete: noop,
};

describe('TaskTable', () => {
  it('отображает все задачи', () => {
    render(<TaskTable {...DEFAULT_PROPS} />);
    expect(screen.getByText('Fix Login Bug')).toBeInTheDocument();
    expect(screen.getByText('Write Tests')).toBeInTheDocument();
    expect(screen.getByText('Design UI')).toBeInTheDocument();
  });

  it('отображает счётчик задач', () => {
    render(<TaskTable {...DEFAULT_PROPS} />);
    expect(screen.getByText(/3 of 3 tasks/i)).toBeInTheDocument();
  });

  it('фильтрует задачи по статусу Done', () => {
    render(<TaskTable {...DEFAULT_PROPS} filterStatus="Done" />);
    expect(screen.getByText('Write Tests')).toBeInTheDocument();
    expect(screen.queryByText('Fix Login Bug')).not.toBeInTheDocument();
    expect(screen.queryByText('Design UI')).not.toBeInTheDocument();
    expect(screen.getByText(/1 of 3 tasks/i)).toBeInTheDocument();
  });

  it('фильтрует задачи по категории Design', () => {
    render(<TaskTable {...DEFAULT_PROPS} filterCategory="Design" />);
    expect(screen.getByText('Design UI')).toBeInTheDocument();
    expect(screen.queryByText('Fix Login Bug')).not.toBeInTheDocument();
  });

  it('показывает пустое состояние если нет подходящих задач', () => {
    render(<TaskTable {...DEFAULT_PROPS} filterStatus="In Progress" filterCategory="Design" />);
    expect(screen.getByText(/no tasks found/i)).toBeInTheDocument();
  });

  it('показывает пустое состояние при пустом массиве задач', () => {
    render(<TaskTable {...DEFAULT_PROPS} tasks={[]} />);
    expect(screen.getByText(/no tasks found/i)).toBeInTheDocument();
    expect(screen.getByText(/0 of 0 tasks/i)).toBeInTheDocument();
  });

  it('отображает имена ассайни', () => {
    render(<TaskTable {...DEFAULT_PROPS} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
    expect(screen.getByText('Carol')).toBeInTheDocument();
  });

  it('применяет completed-стиль к выполненным задачам', () => {
    render(<TaskTable {...DEFAULT_PROPS} />);
    const completedTitle = screen.getByText('Write Tests');
    expect(completedTitle).toHaveClass('completed');
  });
});
