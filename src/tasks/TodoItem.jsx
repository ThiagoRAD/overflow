import { BiCheck, BiCheckbox } from 'react-icons/bi'
import useTodoStore from './store/useTodoStore'

const TodoItem = ({ todo }) => {

  const { completeTodo } = useTodoStore()
  const onClick = () => {
    completeTodo(todo.id)
  }

  return (
    <div 
      className="pl-4 pr-4 border-2 border-t-0 border-r-0 border-l-0 flex justify-between items-center cursor-pointer transition-all duration-200 hover:bg-white/5 hover:shadow-lg text-lg box-sh"
      style={{ borderColor: todo.color }}
      onClick={onClick}
    >
      <div className="flex items-center justify-between w-full">
        <h3 >{todo.name}</h3>
      </div>
    </div>
  )
}

export default TodoItem
