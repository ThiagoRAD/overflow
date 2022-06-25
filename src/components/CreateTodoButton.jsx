import {useNavigate} from 'react-router-dom';
import GlassButton from './GlassButton';
import { BiBookmarkPlus } from 'react-icons/bi'

const CreateTodoButton = () => {

  const navigate = useNavigate()

  return (
    <GlassButton onClick={() => navigate("/create-todo")} label="Create todo" aria-label="Create todo" role="menuitem">
      <BiBookmarkPlus />
    </GlassButton>
  );
};

export default CreateTodoButton;
