import styles from "./styles.module.css";
const SelectOptions = ({ options, onChange, value, name }) => {
  return (
    <select
      onChange={onChange}
      value={value}
      name={name}
      className={styles.input}
    >
      <option value="">select option</option>
      {options.map((el, id) => {
        return (
          <option value={el} key={id}>
            {el}
          </option>
        );
      })}
    </select>
  );
};
export default SelectOptions;
