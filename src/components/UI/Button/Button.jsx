import styles from "./styles.module.css";
const Button = ({
  children,
  type = "submit",
  variant = "primary",
  onClick,
  style,
}) => {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
};
export default Button;
