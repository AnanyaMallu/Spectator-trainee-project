import { useState } from 'react';

function InputBox({ onAdd }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    function handleAdd() {
        if (name.trim() === '' || email.trim() === '') return;
        onAdd(name.trim(), email.trim());
        setName('');
        setEmail('');
    }

    return (
        <div className="input-box">
            <p>Source Name:</p>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <p>Source Email:</p>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={handleAdd}>ADD</button>
        </div>
    )
}
export default InputBox;