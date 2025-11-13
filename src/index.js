const express = require('express');
const datos= require('./datos.json');
const app = express();

app.use(express.json());
app.use(express.static(__dirname + 'src/public'));

app.get('/',(req,res)=>{
    res.send(datos);
});

app.get('/:categoria/:categoria', (req,res)=>{
    const categoria = req.params.categoria;
    
    if(datos[categoria]){
        res.send(datos[categoria]);
    }else{
        res.send("No existe esa categoria")
    }
});

app.get('/img',(req,res)=>{
    res.sendFile(__dirname + '/public/img/lomito.jpg');
});


app.listen(3000,()=>{
    console.log("servidor escuchando en el puerto 3000");
});