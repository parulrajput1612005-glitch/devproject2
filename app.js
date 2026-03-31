import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({ name: '', email: '', role: '' });

    const fetchUsers = async () => {
        const res = await axios.get('/api/users');
        setUsers(res.data);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('/api/users/add', form);
        fetchUsers();
    };

    return (
        <div>
            <h2>Add User</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
                <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
                <input placeholder="Role" onChange={e => setForm({ ...form, role: e.target.value })} />
                <button>Add</button>
            </form>

            <h2>Users</h2>
            {users.map(u => (
                <div key={u._id}>{u.name} - {u.email}</div>
            ))}
        </div>
    );
}

export default App;