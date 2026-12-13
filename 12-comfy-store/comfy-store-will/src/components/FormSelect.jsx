const FormSelect = ({ label, name, list, defaultValue, size = "" }) => {
  return (
    <fieldset className="form-control">
      <label htmlFor={name} className="label capitalize">
        {label}
      </label>
      <select
        id={name}
        name={name}
        defaultValue={defaultValue}
        className={`select ${size}`.trim()}
      >
        {list.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </fieldset>
  );
};

export default FormSelect;
