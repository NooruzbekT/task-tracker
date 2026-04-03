/**
   Тестирование кастомного хука useForm
 * Проверяем: обновление полей, reset, setValue.
 */
import { renderHook, act } from '@testing-library/react';
import { useForm } from '../hooks/useForm';

const INITIAL = { title: '', priority: 'Medium', tags: [] };

describe('useForm', () => {
  it('инициализирует значения формы корректно', () => {
    const { result } = renderHook(() => useForm(INITIAL));
    expect(result.current.values).toEqual(INITIAL);
  });

  it('handleChange обновляет поле через событие', () => {
    const { result } = renderHook(() => useForm(INITIAL));

    act(() => {
      result.current.handleChange('title')({
        target: { value: 'New Task', type: 'text' },
      });
    });

    expect(result.current.values.title).toBe('New Task');
  });

  it('handleChange не затрагивает другие поля', () => {
    const { result } = renderHook(() => useForm(INITIAL));

    act(() => {
      result.current.handleChange('priority')({
        target: { value: 'High', type: 'text' },
      });
    });

    expect(result.current.values.priority).toBe('High');
    expect(result.current.values.title).toBe('');
  });

  it('setValue программно устанавливает поле', () => {
    const { result } = renderHook(() => useForm(INITIAL));

    act(() => {
      result.current.setValue('title', 'Programmatic');
    });

    expect(result.current.values.title).toBe('Programmatic');
  });

  it('reset возвращает форму к начальным значениям', () => {
    const { result } = renderHook(() => useForm(INITIAL));

    act(() => {
      result.current.handleChange('title')({
        target: { value: 'Changed', type: 'text' },
      });
    });
    expect(result.current.values.title).toBe('Changed');

    act(() => {
      result.current.reset();
    });
    expect(result.current.values).toEqual(INITIAL);
  });

  it('handleChange корректно обрабатывает checkbox', () => {
    const { result } = renderHook(() => useForm({ agreed: false }));

    act(() => {
      result.current.handleChange('agreed')({
        target: { value: 'on', type: 'checkbox', checked: true },
      });
    });

    expect(result.current.values.agreed).toBe(true);
  });
});
