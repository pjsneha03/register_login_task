//App.js
 
 
import React, { useState } from 'react';

import { Provider, useSelector, useDispatch } from 'react-redux';

import store from './store';

import { setStudent } from './actions';

import 'bootstrap/dist/css/bootstrap.min.css';
 
const StudyApp = () => {

    const dispatch = useDispatch();

    const student = useSelector(state => state.currentStudent);

    const [credentials, setCredentials] = useState({ email: '', password: '' });

    const [session, setSession] = useState({ subject: '', time: '' });
 
    // Handle Registration (POST)

    const register = async () => {

        await fetch('http://localhost:3000/users', {

            method: 'POST',

            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify(credentials)

        });

        alert("Account Created! You can now Login.");

    };
 
    // Handle Login (GET)

    const login = async (e) => {

        e.preventDefault();

        const res = await fetch(`http://localhost:3000/users?email=${credentials.email}&password=${credentials.password}`);

        const data = await res.json();

        if (data.length > 0) {

            dispatch(setStudent(data[0]));

            alert("Welcome to Study Buddy!");

        } else { alert("User not found!"); }

    };
 
    // Handle Booking (POST with User ID)

    const bookSession = async (e) => {

        e.preventDefault();

        if (!student) return alert("Please login first!");
 
        await fetch('http://localhost:3000/sessions', {

            method: 'POST',

            headers: { 'Content-Type': 'application/json' },

            body: JSON.stringify({

                ...session,

                studentId: student.id, // THE KEY: Links session to specific user

                studentEmail: student.email

            })

        });

        alert("Session Booked Successfully!");

    };
 
    return (
<div className="container mt-5">
<h1 className="text-center text-primary mb-5">🎓 Study Buddy Platform</h1>
<div className="row">

                {/* Auth Section */}
<div className="col-md-5 p-4 shadow rounded bg-light">
<h3>Join the Community</h3>
<form onSubmit={login}>
<input className="form-control mb-3" placeholder="Email" onChange={e => setCredentials({...credentials, email: e.target.value})} required />
<input className="form-control mb-3" type="password" placeholder="Password" onChange={e => setCredentials({...credentials, password: e.target.value})} required />
<button className="btn btn-primary w-100 mb-2">Login</button>
<button type="button" onClick={register} className="btn btn-outline-dark w-100">Register</button>
</form>
</div>
 
                <div className="col-md-2 d-flex align-items-center justify-content-center"><h3>→</h3></div>
 
                {/* Booking Section */}
<div className="col-md-5 p-4 shadow rounded bg-white">
<h3>Book a Tutor Session</h3>
<form onSubmit={bookSession}>
<input className="form-control mb-3" placeholder="Subject (e.g. React, Math)" onChange={e => setSession({...session, subject: e.target.value})} required />
<input className="form-control mb-3" type="datetime-local" onChange={e => setSession({...session, time: e.target.value})} required />
<button className="btn btn-success w-100">Schedule Session</button>
</form>

                    {student && <div className="alert alert-info mt-3">Logged in: <b>{student.email}</b></div>}
</div>
</div>
</div>

    );

};
 
export default function App() {

    return (
<Provider store={store}>
<StudyApp />
</Provider>

    );

}
 