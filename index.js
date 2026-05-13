/*#############################################################
=> Importações principais e configurações iniciais
#############################################################*/
import express from "express";
import path from "path";
import fetch from "node-fetch";
import fs from "fs";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

// Corrige __dirname e __filename no modo ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const usersFile = path.join(__dirname, "server", "users.json");

/*#############################################################
=> Configurações globais
#############################################################*/

// Permitir JSON nas requisições
app.use(express.json());

// Arquivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Rotas principais
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
  console.log("Página inicial acessada");
});

// =-------> rota Home_Service Dask 

app.get("/Home", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "Pagina_inicial.html"));
  console.log("Página inicial acessada home logada ");

});

//-----------------> Rota  da pagina de cadastro de  usuarios  <---------------------- 
app.get("/cadastro", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "menu", "cadastros.html"));
  console.log("Página inicial de cadastro logada ");

});

//----------------> Rota  da pagina de catalogo de acessos  <----------------------
app.get("/documentos",(req,res)=>{

  res.sendFile(path.join(__dirname,"public","menu","catalogoconv.html"))
  console.log("pagina de acessos logada ")
});

/*#############################################################
=> Rotas de acesso ao Json  API 
#############################################################*/

//--------------> Rota de acesso ao arquivo users.json <----------------------

app.get("/usersapi", (req, res) => {
  res.status(200).sendFile(__dirname + '/server/users.json');
  console.log("Rota de usuários JSON acessada");
});




/*#############################################################
=> Configurações de login básicas "28/10/2025" -> Kauã Silva
#############################################################*/

// Criação do JSON caso não exista
if (!fs.existsSync(usersFile)) {
  fs.writeFileSync(
    usersFile,
    JSON.stringify([{ usuario: "admin", senha: "1234" }], null, 2)
  );
}

// Rota de login (conexão com o HTML)
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res
      .status(400)
      .json({ success: false, error: "Usuário ou senha não informados." });
  }

  const users = JSON.parse(fs.readFileSync(usersFile));
  const user = users.find(
    (u) => u.usuario === username && u.senha === password
  );

  if (user) {
    return res.json({
      success: true,
      message: "Login bem-sucedido!",
      user: user.usuario,
    });
  } else {
    return res.status(401).json({
      success: false,
      error: "Usuário ou senha inválidos.",
    });
  }
});

/*#############################################################
=> Integração do Jsson para URL 
#############################################################*/

// Exemplo de novo usuário a ser adicionado
// const newUser = {
//     usuario: "novoUsuario",
//     senha: "senhaSegura"
// };

// // Função para ler o arquyivo JSON de usuários
// function readUsersFile() {   
//     const data = fs.readFileSync('../../server/users.json','utf-8');
//     const dados = JSON.parse(data);// transformando json em objeto
//     console.log(dados);
    
//     return dados;

// }


// function addUser(newUser){
//     const users = readUsersFile();
//     users.push(newUser);
//     fs.writeFileSync('../../server/users.json', JSON.stringify(users, null, 2));
    
//     console.log(`Cadastro realizado do usuario ${newUser}`);
// };

// addUser(newUser); // lembre sempre de traser o objeto a ser tranferido no parametro 
// readUsersFile();













/*#############################################################
=> Inicialização do servidor
#############################################################*/

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
