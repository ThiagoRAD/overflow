import {useNavigate} from 'react-router-dom';
import GlassButton from './GlassButton';
import { BiBookmarkPlus } from 'react-icons/bi'

const CreateTodoButton = () => {

  const navigate = useNavigate()

  return (
    <div onClick={() => navigate("/create-todo")}>
      <BiBookmarkPlus />
    </div>
  );
};

export default CreateTodoButton;
