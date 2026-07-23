// components/atoms/Button.jsx

function Button({ text, onClick }) {

    return (
        <button onClick={onClick}>
            {text}
        </button>
    );
}

export default Button;