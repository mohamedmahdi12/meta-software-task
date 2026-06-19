import './Button.css';

function Button({ children, active = false, onClick }) {
  return (
    <button
      type="button"
      className={`button${active ? ' button--active' : ''}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
