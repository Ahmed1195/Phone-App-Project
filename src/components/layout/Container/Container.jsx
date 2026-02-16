import styles from "./index.module.css";

const Container = ({ children, variant = "primary", style, className }) => {
  return (
    <div
      className={`
      ${className ? `${className} ${styles.container} ` : styles.container}
      ${variant ? styles[variant] : ""}
      `}
      style={style}
    >
      {children}
    </div>
  );
};
export default Container;
