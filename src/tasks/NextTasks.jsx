import CreateTaskButton from '../components/CreateTaskButton';
import CreateTodoButton from '../components/CreateTodoButton';
import TaskList from './TaskList';
import TodoList from './TodoList';
import Header from '../components/Header';
import EditModeButton from '../components/EditModeButton'
import useEditStore from './store/useEditStore'
import { useEffect } from 'react'
import TagsManagementButton from '../components/TagsManagementButton'
import ArchiveButton from '../components/ArchiveButton'

const NextTasks = () => {

  const { editMode, toggleEditMode } = useEditStore();

  useEffect(() => {
    if(editMode) toggleEditMode()
  }, [])

  return (
    <div>
      <Header>
        <ArchiveButton />
        <EditModeButton />
        <TagsManagementButton />
        <CreateTaskButton />
        <CreateTodoButton />
      </Header>
      <TodoList />
      <TaskList />
    </div>
  );
};

export default NextTasks;
