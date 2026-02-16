import styles from "./styles.module.css";
const InputText = ({ placeholder, onChange, value, name, style }) => {
  return (
    <input
      className={styles.input}
      placeholder={placeholder}
      onChange={onChange}
      value={value}
      name={name}
      style={style}
    />
  );
};
export default InputText;
