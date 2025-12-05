import './Select.css';

const Select = ({ options, placeholder, ...props }) => (
    <select className="custom-select" {...props}>
        <option value="" disabled selected>{placeholder}</option>
        {options.map((option, index) => (
            <option key={index} value={option.value}>
                {option.label}
            </option>
        ))}
    </select>
);

export default Select;