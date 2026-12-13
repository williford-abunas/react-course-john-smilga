const FormCheckbox = ({ label, name, defaultValue, size = "" }) => {
  return (
    <div className="flex flex-col items-center gap-2">
      <label htmlFor={name} className="label cursor-pointer capitalize">
        {label}
      </label>
      <input
        id={name}
        type="checkbox"
        name={name}
        defaultChecked={defaultValue}
        className={`checkbox checkbox-primary ${size}`.trim()}
      />
    </div>
  );
};

export default FormCheckbox;
