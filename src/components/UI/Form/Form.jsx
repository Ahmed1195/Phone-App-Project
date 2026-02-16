const Form = ({ onSubmit, children, style }) => {
  return (
    <form style={style} onSubmit={onSubmit}>
      {children}
    </form>
  );
};
export default Form;
