// Mock Supabase client for demo mode
import demoDatabaseService from './demoDatabaseService';

const mockDatabase = {
  opportunities: JSON.parse(JSON.stringify(demoDatabaseService.opportunities)),
  documents: JSON.parse(JSON.stringify(demoDatabaseService.documents)),
  hackathonTeams: JSON.parse(JSON.stringify(demoDatabaseService.hackathonTeams)),
};

export const mockSupabase = {
  from: (table) => {
    return {
      select: (columns = '*') => {
        return {
          eq: (column, value) => {
            // Return a thenable object that works with await
            return Promise.resolve().then(() => {
              const data = (mockDatabase[table] || []).filter(
                (item) => item[column] === value
              );
              return { data, error: null };
            });
          },
          order: (column, options = {}) => {
            return Promise.resolve().then(() => {
              const data = [...(mockDatabase[table] || [])].sort((a, b) => {
                const aVal = a[column];
                const bVal = b[column];
                const isAscending = options.ascending !== false;
                if (typeof aVal === 'string' && typeof bVal === 'string') {
                  return isAscending
                    ? aVal.localeCompare(bVal)
                    : bVal.localeCompare(aVal);
                }
                if (isAscending) {
                  return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
                }
                return bVal > aVal ? 1 : bVal < aVal ? -1 : 0;
              });
              return { data, error: null };
            });
          },
        };
      },
      insert: (insertData) => {
        return Promise.resolve().then(() => {
          const items = Array.isArray(insertData) ? insertData : [insertData];
          const newItems = items.map(item => ({
            ...item,
            id: item.id || Math.random().toString(36).substr(2, 9),
            created_at: item.created_at || new Date().toISOString(),
          }));

          if (!mockDatabase[table]) mockDatabase[table] = [];
          mockDatabase[table].push(...newItems);

          return { data: newItems, error: null };
        });
      },
      update: (updateData) => {
        return {
          eq: (column, value) => {
            return Promise.resolve().then(() => {
              if (mockDatabase[table]) {
                const index = mockDatabase[table].findIndex(
                  (item) => item[column] === value
                );
                if (index >= 0) {
                  mockDatabase[table][index] = {
                    ...mockDatabase[table][index],
                    ...updateData,
                    updated_at: new Date().toISOString(),
                  };
                  return { data: [mockDatabase[table][index]], error: null };
                }
              }
              return { data: [], error: null };
            });
          },
        };
      },
      delete: () => {
        return {
          eq: (column, value) => {
            return Promise.resolve().then(() => {
              if (mockDatabase[table]) {
                mockDatabase[table] = mockDatabase[table].filter(
                  (item) => item[column] !== value
                );
              }
              return { data: null, error: null };
            });
          },
        };
      },
      on: () => ({
        on: function () { return this; },
        subscribe: function () { return this; },
      }),
    };
  },
};

export default mockSupabase;
