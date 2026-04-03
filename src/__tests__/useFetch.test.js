/**
    Тестирование кастомного хука useFetch с mock API.
 * Проверяем: состояние загрузки, успешное получение данных, обработку ошибок.
 */
import { renderHook, waitFor, act } from '@testing-library/react';
import { useFetch } from '../hooks/useFetch';

describe('useFetch', () => {
  it('начинает с loading=true, data=null, error=null', () => {
    const fetchFn = () => new Promise(() => {}); // никогда не резолвится
    const { result } = renderHook(() => useFetch(fetchFn));

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();
  });

  it('устанавливает data и loading=false при успешном запросе', async () => {
    const mockData = [{ id: '1', title: 'Task A' }];
    const fetchFn = jest.fn().mockResolvedValue(mockData);

    const { result } = renderHook(() => useFetch(fetchFn));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBeNull();
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });

  it('устанавливает error и loading=false при ошибке запроса', async () => {
    const fetchFn = jest.fn().mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useFetch(fetchFn));

    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.error).toBe('Network error');
    expect(result.current.data).toBeNull();
  });

  it('вызывает fetchFn повторно при refetch', async () => {
    const mockData = [{ id: '1', title: 'Task A' }];
    const fetchFn = jest.fn().mockResolvedValue(mockData);

    const { result } = renderHook(() => useFetch(fetchFn));
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.refetch();
    });

    expect(fetchFn).toHaveBeenCalledTimes(2);
  });

  it('обновляет данные при повторном успешном запросе', async () => {
    const first  = [{ id: '1', title: 'First' }];
    const second = [{ id: '2', title: 'Second' }];
    const fetchFn = jest.fn()
      .mockResolvedValueOnce(first)
      .mockResolvedValueOnce(second);

    const { result } = renderHook(() => useFetch(fetchFn));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toEqual(first);

    await act(async () => {
      await result.current.refetch();
    });
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toEqual(second);
  });

  it('после ошибки сбрасывает error при успешном refetch', async () => {
    const fetchFn = jest.fn()
      .mockRejectedValueOnce(new Error('Fail'))
      .mockResolvedValueOnce([{ id: '1' }]);

    const { result } = renderHook(() => useFetch(fetchFn));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBe('Fail');

    await act(async () => {
      await result.current.refetch();
    });
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBeNull();
    expect(result.current.data).toEqual([{ id: '1' }]);
  });
});
