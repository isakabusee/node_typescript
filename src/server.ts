import express, { Request, Response, NextFunction } from 'express';
import { json } from 'body-parser';

interface User {
    id: number;
    name: string;
    email:string;
}

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

//Middleware
app.use(json());

//In-memory user data
let users: User[] = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
    { id: 3, name: 'James', email: 'james@example.com' }
];

// Routes for CRUD operations on users
app.get('/api/users', (req: Request, res: Response) => {
    res.json(users);
});

app.get('/api/users/:id', (req: Request, res: Response) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
});

app.post('/api/users', (req: Request, res: Response) => {
    const  {username, email}  = req.body;
    if (!username || !email) {
        return res.status(400).json({ message: 'Username and email are required' });
    }
    const newUser: User = {
        id: users.length + 1,
        name: username,
        email: email
    };
    users.push(newUser);
    res.status(201).json(newUser);
}
);

app.put('/api/users/:id', (req: Request, res: Response) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { username, email } = req.body;
    if (username) user.name = username;
    if (email) user.email = email;

    res.json(user);
});

app.delete('/api/users/:id', (req: Request, res: Response) => {
    const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
    if (userIndex === -1) return res.status(404).json({ message: 'User not found' });

    users.splice(userIndex, 1);
    res.status(204).send();
});

//Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
});

//Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});