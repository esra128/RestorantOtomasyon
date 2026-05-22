const express = require("express");
const sql = require("mssql/msnodesqlv8");

const app = express();

app.use(express.json());
app.use(express.static(__dirname + "/public"));

const config = {
  connectionString:
    "Driver={ODBC Driver 17 for SQL Server};Server=localhost\\SQLEXPRESS;Database=RestoranDB;Trusted_Connection=Yes;"
};


// SQL bağlantısı
sql.connect(config)
.then(()=>{
    console.log("SQL bağlandı");
})
.catch((err)=>{
    console.log(err.message);
});


// ANA SAYFA
app.get("/",(req,res)=>{
    res.sendFile(__dirname + "/public/index.html");
});


// PERSONELLER
app.get("/personeller",async(req,res)=>{

try{

const sonuc = await sql.query`
SELECT * FROM Personeller
`

res.json(sonuc.recordset)

}
catch(err){

res.status(500).send(err.message)

}

});


// PERSONEL SİL
app.delete("/personel-sil/:id",async(req,res)=>{

try{

await sql.query`
DELETE FROM Personeller
WHERE ID=${req.params.id}
`

res.send("Silindi")

}
catch(err){

res.status(500).send(err.message)

}

});


// REZERVASYONLAR
app.get("/rezervasyonlar",async(req,res)=>{

try{

const sonuc = await sql.query`
SELECT * FROM Rezervasyonlar
`

res.json(sonuc.recordset)

}
catch(err){

res.status(500).send(err.message)

}

});


app.listen(3000,()=>{
console.log("3000 portu çalışıyor")
});