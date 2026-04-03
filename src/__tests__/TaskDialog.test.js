/**
   Тестирование компонента TaskDialog (форма добавления задачи).
 * Проверяем: отображение полей, валидационные ошибки, вызов onSave при Submit.
 */
import '@testing-library/jest-dom';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TaskDialog from '../components/TaskDialog';

const noop = () => {};

describe('TaskDialog', () => {
  it('отображает заголовок модалки', () => {
    render(<TaskDialog title="Add New Task" onClose={noop} onSave={noop} />);
    expect(screen.getByText('Add New Task')).toBeInTheDocument();
  });

  it('отображает все обязательные поля', () => {
    render(<TaskDialog title="Add New Task" onClose={noop} onSave={noop} />);
    expect(screen.getByPlaceholderText(/enter task title/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/enter assignee name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/describe the task/i)).toBeInTheDocument();
  });

  it('показывает ошибку валидации при submit пустой формы', async () => {
    render(<TaskDialog title="Add New Task" onClose={noop} onSave={noop} />);
    // Очищаем dueDate чтобы форма была невалидна
    const titleInput = screen.getByPlaceholderText(/enter task title/i);
    fireEvent.change(titleInput, { target: { value: '' } });

    fireEvent.click(screen.getByText('Add Task'));

    await waitFor(() => {
      expect(screen.getByText(/task title is required/i)).toBeInTheDocument();
    });
  });

  it('показывает ошибку если заголовок слишком короткий', async () => {
    render(<TaskDialog title="Add New Task" onClose={noop} onSave={noop} />);
    const input = screen.getByPlaceholderText(/enter task title/i);
    await userEvent.type(input, 'AB');
    fireEvent.blur(input);

    await waitFor(() => {
      expect(screen.getByText(/too short/i)).toBeInTheDocument();
    });
  });

  it('вызывает onSave с данными при валидном Submit', async () => {
    const onSave = jest.fn();
    render(<TaskDialog title="Add New Task" onClose={noop} onSave={onSave} />);

    await userEvent.type(screen.getByPlaceholderText(/enter task title/i), 'Fix the bug');
    await userEvent.type(screen.getByPlaceholderText(/enter assignee name/i), 'Nooruzbek');
    await userEvent.type(screen.getByPlaceholderText(/describe the task/i), 'Detailed description here');

    fireEvent.click(screen.getByText('Add Task'));

    await waitFor(() => {
      expect(onSave).toHaveBeenCalledTimes(1);
      expect(onSave).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'Fix the bug', assignee: 'Nooruzbek' })
      );
    });
  });

  it('НЕ вызывает onSave если форма невалидна', async () => {
    const onSave = jest.fn();
    render(<TaskDialog title="Add New Task" onClose={noop} onSave={onSave} />);
    fireEvent.click(screen.getByText('Add Task'));
    await waitFor(() => expect(onSave).not.toHaveBeenCalled());
  });

  it('вызывает onClose при клике Cancel', () => {
    const onClose = jest.fn();
    render(<TaskDialog title="Add New Task" onClose={onClose} onSave={noop} />);
    fireEvent.click(screen.getByText('Cancel'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('предзаполняет форму данными задачи при редактировании', () => {
    const task = {
      id: '1', title: 'Existing Task', assignee: 'Alice',
      description: 'Some description', category: 'Design',
      priority: 'High', dueDate: '2026-12-31', status: 'In Progress', tags: [],
    };
    render(<TaskDialog title="Edit Task" task={task} onClose={noop} onSave={noop} />);
    expect(screen.getByDisplayValue('Existing Task')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Alice')).toBeInTheDocument();
    expect(screen.getByText('Update Task')).toBeInTheDocument();
  });
});
