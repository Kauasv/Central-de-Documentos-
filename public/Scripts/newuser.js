
// consumeindo a API de usuarios criada no index.js

async function carregarUsuarios() {
  try {
    const response = await fetch('http://localhost:3000/usersapi');

    if (!response.ok) {
      throw new Error(`Erro ao carregar usuários: ${response.statusText}`);
    }

    const users = await response.json();
    return users; // RETORNA OS USUÁRIOS

  } catch (error) {
    console.error("Erro ao carregar usuários:", error);
    return [];
  }
}


async function viewUsers() {
  const users = await carregarUsuarios(); // recebe os dados carregados da API

  const objListUsers = document.getElementById("listausuarios");
  objListUsers.innerHTML = ""; // limpando a lista

  users.forEach(user => {
    const li = document.createElement("li");
    li.textContent = user.usuario; // ajuste conforme seu JSON
    objListUsers.appendChild(li);
  });
}



// function getUsers(){
//     const nome = document.getElementById("login").value;
//     const Email = document.getElementById("Email").value;
//     const senha = document.getElementById("password").value; 
//     const senha2 = document.getElementById("password2").value; 


//     if(senha != senha2){ 

//         windows.alert(`senhas não conferem`);

//     }else{

//         window.alert(`usuario criado`);
//         console.log(`nome ${nome}, senha ${senha},senha2 ${senha2}, email ${Email}`);

//     };   

// };


