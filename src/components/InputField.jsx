const InputField = ({ label, type = 'text', icon, value, onChange, error }) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700 font-semibold mb-2">{label}</label>
      <div className="relative flex items-center">
        {icon && <span className="absolute left-3 text-xl text-agricultural-600">{icon}</span>}
        <input
          type={type}
          value={value}
          onChange={onChange}
          className={`input-field ${icon ? 'pl-10' : ''} ${
            error ? 'border-red-500 focus:ring-red-500' : ''
          }`}
          placeholder={label}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default InputField;
