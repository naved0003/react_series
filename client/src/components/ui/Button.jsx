function Button({ children, variant = 'primary', ...props }) {
  const classes =
    variant === 'primary'
      ? 'bg-accentBlue text-white hover:bg-accentPurple'
      : 'border border-border text-zinc-200 hover:border-accentBlue hover:text-white';

  return (
    <button
      {...props}
      className={`rounded-xl px-5 py-3 text-sm font-medium transition duration-300 ease-out ${classes}`}
    >
      {children}
    </button>
  );
}

export default Button;
