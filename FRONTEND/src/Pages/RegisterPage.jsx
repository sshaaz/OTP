// src/page/registerPage.js
import React, { useState } from "react";

import axios from 'axios';
import { useNavigate } from
    'react-router-dom';  // Import useNavigate

function RegisterPage() {
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();  // Initialize useNavigate

    const handleRegister = async () => {
        try {
            //SEND POST REQUEST TO BACKEND FOR RESGISTRATION
            await axios.post('http://localhost:5000/api/register', {
                userName, email, password});
                alert('User registered successfully!');
            
                // After successful registration, redirect to the login page
                navigate('/login'); // Redirect to login page 
        } catch (error) {
            console.error('Error during registratoin',error);
            alert('Registeration failed!');
        }
    };

    return (
        <div>
            <h2>Register</h2>
            <input 
            placeholder="userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            />
            
            <input 
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            />

            <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            />
            
            <button onClick={handleRegister}>register</button>
       </div>
    );
}


export default RegisterPage;