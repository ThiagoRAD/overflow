import Blur from './Blur';

const GlassButton = ({children, label, className = '', ...props}) => {
  return (
    <button className={`relative overflow-hidden shadow-lg rounded-[--btn-radius] cursor-pointer ${label ? 'h-10 w-full' : 'h-7.5 w-7.5'} ${className}`} {...props}>
      <Blur></Blur>
      {/* {/* <div className='absolute inset-0 backdrop-filter-[--btn-filters]' /> */}
      <div className={`absolute inset-0 inline-flex items-center font-bold text-white bg-[--btn-content-bg] ${label ? 'justify-start gap-3 px-3' : 'justify-center'}`}>
        {children}
        {label && <span className="text-xs">{label}</span>}
      </div>
    </button>
  );
};

export default GlassButton;
