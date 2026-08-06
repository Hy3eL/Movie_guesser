import {useState} from 'react';


function GuessInput({ onGuess }) {
    const [guess, setGuess] = useState("");
    function handleChange(e) {
        e.preventDefault();
        if (guess.trim() === "") return;
        
        onGuess(guess);
        setGuess("");
    }
    return (
        <form onSubmit={handleSubmit}>

        <input
            type="text"
            placeholder="Enter movie name..."
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
        />

        <button type="submit">
            Guess
        </button>

        </form>
    );
}

export default GuessInput;