const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/users', (req, res) => {
    res.json({
        "user": [
            {id:1, username:"Hai", email:"hai@gmail.com"} ,
            {id:2, username:"Hai2", email:"hai2@gmail.com"} ,
        ]
    })
});

app.post('/login', (req,res) => {
    const email = req.body.email
    const password = req.body.password;

    res.json({
        email,
        password
    })
})

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
