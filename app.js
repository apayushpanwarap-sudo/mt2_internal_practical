
const express = require('express');
const app = express();

app.use(express.json());


let employees = [
    { id: 1, name: "Rahul", salary: 20000 },
    { id: 2, name: "Aman", salary: 25000 }
];


app.get('/employees', (req, res) => {
    res.json(employees);
});


app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.send("Employee added successfully");
});


app.put('/employees/:id', (req, res) => {
    const id = Number(req.params.id);
    const employee = employees.find(e => e.id === id);

    if (employee) {
        employee.name = req.body.name;
        employee.salary = req.body.salary;
        res.send("Employee updated successfully");
    } else {
        res.send("Employee not found");
    }
});


app.delete('/employees/:id', (req, res) => {
    const id = Number(req.params.id);
    employees = employees.filter(e => e.id !== id);
    res.send("Employee deleted successfully");
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});
