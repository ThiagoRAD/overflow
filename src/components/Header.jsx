import {AiOutlineClockCircle} from 'react-icons/ai';
import {RiRepeatLine} from 'react-icons/ri';
import {FiMoreVertical} from 'react-icons/fi';
import {useEffect, useRef, useState} from 'react';
import useTaskStore from '../tasks/store/useTaskStore';
import CreateTodoButton from './CreateTodoButton';

const Header = ({children}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const {tasks, stageSize} = useTaskStore();
  const totalTasks = tasks.length;
  const dailyTasks = tasks.filter((task) => task.type === 'Daily').length;
  const cyclicTasks = tasks.filter((task) => task.type === 'Cyclic').length;

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!menuRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  return (
    <header className='flex text-white items-center justify-between'>
      <div className='gap-4 p-4 text-sm flex items-end text-[8px] flex-1'>
        {' '}
        {parseInt(stageSize)} of {totalTasks} tasks
        <span className='text-gray-400 flex items-center'>
          {' '}
          {dailyTasks} <RiRepeatLine /> --- {cyclicTasks} <AiOutlineClockCircle />
        </span>{' '}
      </div>
      <div className="flex items-center">
        <CreateTodoButton />
        <div className='relative p-4 items-center' ref={menuRef}>
          <button
            type='button'
            className='flex h-8 w-8 items-center justify-center rounded-full text-xl text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white'
            aria-label='Open header actions'
            aria-haspopup='menu'
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <FiMoreVertical aria-hidden='true' />
          </button>
          {menuOpen && (
            <div
              className='absolute right-4 top-full z-50 flex min-w-44 flex-col gap-2 rounded-xl border border-white/15 bg-black/90 p-2 shadow-xl backdrop-blur-md'
              role='menu'
              onClick={() => setMenuOpen(false)}
            >
              {children}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
