======================================================> ClientDesk <============================================================


Projeto Help Desk - Em Desenvolvimento
Este é um projeto em fase de testes, desenvolvido com o objetivo de facilitar o ambiente de trabalho na área de Help Desk.

Tecnologias utilizadas:
JavaScript, HTML e CSS: usados para criar um portal web com funcionalidades integradas como acesso rápido ao WhatsApp, e-mail, Microsoft Teams, entre outras ferramentas úteis para profissionais da área.

Servidor em JavaScript: a parte de backend está sendo desenvolvida utilizando Node.js e express.


#########################################
========> Estrutura do projeto <========
#########################################

Central-Web-mais/
│
├── .vscode/                 # Configurações do VS Code
│
├── docs/                    # Documentação do projeto
│   ├── readme.md
│   ├── node.md
│   └── Objetivos.md
│
├── node_modules/            # Dependências do Node.js
│
├── public/                  # Arquivos públicos (Front-end)
│   │
│   │── CSS/
│   │   └── style.css           # Estilos
│   ├── index.html              # Página de login
│   ├── Pagina_inicial.html     # Outras páginas
│   ├── Home_administrativo.html # pagina da administração 1 // cadastro e visualização de usuarios 
│   │
│   │
│   ├── js/
│   │   └── main.js          # Scripts do front-end
│   │
│   ├── img/
│   │   ├── logo.png
│   │   └── background.jpg
│   │
│   └── assets/
│       └── favicon.png
│
├── server/                  Arquivos em json
│   ├── jsons.md
│   ├── users.json
│   ├── middlewares/         # Autenticação / segurança
│   └── 
│
├── teste/                   # Testes e validações
│
├── .gitignore
├── index.js                 # Arquivo principal do servidor
├── package.json
└── package-lock.json


-------------X-----------------------X---------------------X-------------------X----------------X--------------X---------------X--------------


#########################################
========> Como executar o projeto <========
#########################################


Clone o repositório para sua máquina local.

Acesse a pasta do projeto pelo terminal (CMD):

bash
Copiar
Editar
cd caminho/da/pasta
Execute o servidor com o comando:

bash
Copiar
Editar
instale as deendencias do express e os demais 
node index.js 
📌 Este comando requer que o Node.js e o pacote http-server estejam instalados em sua máquina.

-------------X-----------------------X---------------------X-------------------X----------------X--------------X---------------X--------------

#########################################
========> Informações  <========
#########################################
Login de acesso padrão:
Usuário: admin
Senha: 28092025

Observações:
Certifique-se de que as portas utilizadas estão liberadas para acesso local (mesma rede) ou remoto (outras redes).

Para uso em ambiente externo, pode ser necessário configurar redirecionamento de portas no seu roteador e firewall.



-------------------------X----------------------------------------X------------------------------X----------------------------X-


-----------------------X---------------------------------------------X------------------------X------------------------------X
objetivos do projeto ;
Facilitar a integração e utilização das regras e informações dos cientes .
obs estou utilizando como estrtra .json e para o compartilhamento e melhor seguranca os Acesso estão vinculados diretamente ao onedrive. 



----------------------------------------------------------------------------------------------------------------------------------------------
VBantagens da utilizar . 
possiveis riscos / desvantagens. 
    ------> como lidar  com as desvandajens / minimizar as desvantajens   e==> contra partida 


-------------------------------------------X------------------------------X--------------X-----------------------------X-------------------X

estes são os 