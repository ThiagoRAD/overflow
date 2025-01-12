import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import './CreateTask.css';
import useTodoStore from './store/useTodoStore';

const CreateTodo = () => {
  const {createTodo} = useTodoStore();
  const [name, setName] = useState('');
  const [color, setColor] = useState('#ffffff');
  const navigate = useNavigate();

  const handleCreateTodo = (e) => {
    e.preventDefault();
    const id = crypto.randomUUID();
    createTodo({id, name, color});
    navigate(-1);
  };

  return (
    <div className='create-task'>
      <h2>Create Todo</h2>
      <form onSubmit={handleCreateTodo}>
        <div className='form-group'>
          <label>Name</label>
          <input type='text' value={name} onChange={(e) => setName(e.target.value)} required placeholder='' />
        </div>
        <div className='form-group'>
          <label>Color</label>
          <input type='color' value={color} onChange={(e) => setColor(e.target.value)} />
        </div>

        <div className='button-group'>
          <button type='submit' className='btn btn-primary'>
            Create Todo
          </button>
          <button type='button' onClick={() => navigate('/')} className='btn btn-secondary'>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTodo;
