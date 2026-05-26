const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;


// libera toda pasta assets
app.use(
    "/assets",
    express.static(
        path.join(__dirname,"assets")
    )
);


// index principal
app.get("/",(req,res)=>{

    res.sendFile(
        path.join(
            __dirname,
            "index.html"
        )
    );

});


// rota da página nova
app.get("/cleandoc",(req,res)=>{

    res.sendFile(
        path.join(
            __dirname,
            "assets",
            "pages",
            "Cleandoc.html"
        )
    );

});


app.listen(PORT,()=>{

console.log(`
===================================
Servidor iniciado
http://localhost:${PORT}

CleanDoc:
http://localhost:${PORT}/cleandoc
===================================
`);

});
