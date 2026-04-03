import { useMemo } from 'react';

export function useFilter(items, { status = 'All', category = 'All', tags = [] } = {}) {
  return useMemo(() => {
    return items.filter(item => {
      const matchStatus   = status === 'All'   || item.status   === status;
      const matchCategory = category === 'All' || item.category === category;
      const matchTags     = tags.length === 0  || tags.every(tag => item.tags?.includes(tag));
      return matchStatus && matchCategory && matchTags;
    });
  }, [items, status, category, tags]);
}
