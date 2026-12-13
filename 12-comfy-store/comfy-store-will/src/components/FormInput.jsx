const FormInput = ({ label, name, type, defaultValue, size = "" }) => {
  return (
    <fieldset className="form-control">
      <label htmlFor={name} className="label capitalize">{label}</label>
      <input
        id={name}
        type={type}
        name={name}
        className={`input ${size}`.trim()}
        defaultValue={defaultValue}
      />
    </fieldset>
  );
};

export default FormInput;
