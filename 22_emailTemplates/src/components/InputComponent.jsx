export const InputField = ({ label, type, value, onChange, options }) => {
const Tag = "input"
  return  (
    <div>
      <label>
        {label}:
        {type === 'select' ? (
          <select value={value} onChange={onChange}>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input type={type} value={value} onChange={onChange} />
        )}
        <Tag type="date"></Tag> 
        {/* dynamic components */}
      </label>
    </div>
  );
};
