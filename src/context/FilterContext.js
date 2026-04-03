import React, { createContext, useContext, useState, useCallback } from 'react';

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortField, setSortField] = useState('none');
  const [sortOrder, setSortOrder] = useState('asc');

  const handleSort = useCallback((field) => {
    setSortField(prev => {
      if (prev === field) {
        setSortOrder(o => (o === 'asc' ? 'desc' : 'asc'));
        return prev;
      }
      setSortOrder('asc');
      return field;
    });
  }, []);

  const handleFilterStatus = useCallback((val) => setFilterStatus(val), []);
  const handleFilterCategory = useCallback((val) => setFilterCategory(val), []);

  return (
    <FilterContext.Provider value={{
      filterStatus, filterCategory, sortField, sortOrder,
      handleSort, handleFilterStatus, handleFilterCategory,
    }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useFilters must be used within FilterProvider');
  return ctx;
}
