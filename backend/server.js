const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({

    host: 'localhost',
    user: 'root',
    password: 'rodrigo04',
    database: 'db_cadastro',
})

app.post('/cadastro',(req, res)=>{

    const sql = "INSERT INTO tb_user (`nome`, `email`, `senha`) VALUES (?, ?, ?)";
    const values = [req.body.nome, req.body.email, req.body.senha];
    db.query(sql, values, (err, data)=>{
        if(err){
            
            console.log('ERROR');
            return res.json(err);
        }
        return res.json(data)
    })
})

app.post('/login', (req, res)=>{
    const sql = "SELECT * from tb_user where `email`= ? AND `senha` = ?";
    const values = [req.body.email, req.body.senha];
    db.query(sql, values, (err, data)=>{
        if(err){
            console.log('ERROR');
            return res.json(err);
        }
        if(data.length > 0){
            res.json('Sucesso');
        }else{
            return res.json('Inválido')
        }
    })
})

app.listen('8000', ()=>{
    console.log("Rodando")
})