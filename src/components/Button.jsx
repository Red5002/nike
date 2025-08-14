const Button = ({ label, iconUrl , backgroundColor, borderColor, textColor, fullWidth}) => {
  return <button className={` ${fullWidth && 'w-full'} flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none ${backgroundColor ? backgroundColor : 'bg-coral-red'} rounded-full ${textColor ? textColor : 'text-white'} ${borderColor && borderColor}`}>
    {label}
    {iconUrl && <img src={iconUrl} alt="right-arrow" className="ml-2 rounded-full w-5 h-5 "/>}
    
    </button>;
};

export default Button;
