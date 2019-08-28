import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import dbStorage from './dbStorage'

const useTodoStore = create(
  persist(
    (set) => ({
      hasHydrated: false,
      todos: [],
      createTodo: (todo) => set((state) => ({ todos: [...state.todos, todo] })),
      completeTodo: (id) => set((state) => ({ todos: state.todos.filter((todo) => todo.id !== id) })),
      setHasHydrated: (hasHydrated) => set(() => ({ hasHydrated })),
    }),
    {
      name: 'overflow-todos-storage',
      storage: createJSONStorage(() => dbStorage),
    }
  ) 
);

export default useTodoStore;
