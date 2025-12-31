What is Two-Way Binding?

Two-way binding means:

UI → State: When the user types in the input, the state updates

State → UI: When the state changes, the input value updates automatically

Two-Way Binding in React (Form Handling)

Core Idea

React uses:

useState() → to store form data

onChange event → to update state

value attribute → to reflect state in UI

code examples=>

function Form() {
const [name, setName] = useState("");

const handleChange = (event) => {
setName(event.target.value);
};

return (
<div>
<h2>Two Way Binding Example</h2>

      <input
        type="text"

        value={name}

        onChange={handleChange}

        placeholder="Enter your name"
      />

      <p>You typed: {name}</p>
    </div>

);
}

export default Form;

How Two-Way Binding Works Here:

Action Result

User types in input onChange fires

onChange updates state setName()

State updates UI re-renders

Input value updates value={name}

✔ This is two-way binding in React

One-Line Summary

👉 React achieves two-way binding using useState, value, and onChange in controlled form components.
