const InputField = ({ label, children, error }) => {
  return (
    <div className="inputField">
      <label htmlFor={label}>{label}</label>
      {children}
      {error && <span className="errorMsg">{error}</span>}
    </div>
  );
};

export default InputField;
