import useTodoStore from './store/useTodoStore'
import TodoItem from './TodoItem'

const TodoList = () => {
  const {todos} = useTodoStore();
  console.log(todos)
  return (
    <div className='p-4 pt-0 flex flex-col gap-4'>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
