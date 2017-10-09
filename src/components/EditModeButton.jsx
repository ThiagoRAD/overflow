import {BiEdit} from 'react-icons/bi';
import useEditStore from '../tasks/store/useEditStore';
import './EditModeButton.css';
import GlassButton from './GlassButton';

const EditModeButton = () => {
  const {editMode, toggleEditMode} = useEditStore();

  return (
    <GlassButton onClick={toggleEditMode} label={editMode ? 'Done editing' : 'Edit tasks'} aria-label={editMode ? 'Done editing' : 'Edit tasks'} role="menuitem">
      <BiEdit className={'editMode' + (editMode ? ' edit-active' : '')} />
    </GlassButton>
  );
};

export default EditModeButton;
