import { Routes, Route } from 'react-router-dom';
import NextTasks from './tasks/NextTasks'
import CreateTask from './tasks/CreateTask'
import CreateTodo from './tasks/CreateTodo'
import SelectedTask from './tasks/SelectedTask'
import { useTimer } from './tasks/useTimer'
import { useEffect } from 'react'
import TagsManagement from './tasks/TagsManagement'
import Archive from './tasks/Archive'

const App = () => {

  const { startTimer, clearTimer } = useTimer();
  
  useEffect(() => {
    startTimer();
    return () => {
      clearTimer();
    }
  }, [])

  return (
    <div className='bg-000 min-h-screen text-white'>
      <Routes>
        <Route path='/' element={<NextTasks />} />
        <Route path='/create-task' element={<CreateTask />} />
        <Route path='/create-todo' element={<CreateTodo />} />
        <Route path='/archive' element={<Archive />} />
        <Route path='/create-task/:id' element={<CreateTask />} />
        <Route path='/task/:id' element={<SelectedTask />} />
        <Route path='/task/:id' element={<SelectedTask />} />
        <Route path='/tags' element={<TagsManagement />} />

      </Routes>
    </div>
  );
};

export default App;
