//<!-- Script JavaScript para abrir e fechar o menu lateral -->
   
        // Função para abrir o menu lateral
        function openNav() {
            document.getElementById("myNav").style.width = "20%";
            //Criei o if para exibir o botão hamburguer quando o menu lateral estiver aberto
           
            if (document.getElementById("myNav").style.width == "20%") {
                document.querySelector(".open-btn").style.display = "none"; // Esconde o botão hamburguer
            }
        }

        // Função para fechar o menu lateral (Sider nav)
        function closeNav() {
            document.getElementById("myNav").style.width = "0%";
            //Criei o if para exibir o botão hamburguer quando o menu lateral estiver fechado
           
            if (document.getElementById("myNav").style.width == "0%"){
               document.querySelector(".open-btn").style.display = "block"; // vai demonstrar o botao hamburger 
            }
        }
    // ======================================================================================
    // ======================================================================================
    //
    // // <!--Funções de abertura de submenus da sider nav home Service dask home page -->
    //
    // ======================================================================================
    // ======================================================================================
        function tapZendesk() {
            const submenu = document.getElementById("submenuZendesk");
            submenu.style.display = submenu.style.display === "block"?"none":"block";
        }
    
        function tapSubmenu() {
            const submenu = document.getElementById("submenuClientes");
            submenu.style.display = submenu.style.display ==="block" ?"none":"block";

        }
    
        function tapSubmenuprod() {
            const submenu = document.getElementById("submenuClientesprod");
            submenu.style.display = submenu.style.display ==="block" ?"none":"block";

        }
        function TapAdminstrator() {
            const submenu = document.getElementById("submenuAdministrator");
            submenu.style.display = submenu.style.display ==="block" ?"none":"block";
        }

    
    // ======================================================================================
    // ======================================================================================
    // Funcções de abertura de submenu da janela de catalogo de acessos 
    //
    // ======================================================================================
    // ======================================================================================
        function tapAcessos() {
            const submenu = document.getElementById("submenuClientes");
            submenu.style.display = submenu.style.display ==="block" ?"none":"block";

        }
    
   
        function tapSubmenutreina() {
            const submenu = document.getElementById("submenutreina");
            submenu.style.display = submenu.style.display ==="block" ?"none":"block";

        }
        function tapSubmenuinfor() {
            const submenu = document.getElementById("submenuinfor");
            submenu.style.display = submenu.style.display ==="block" ?"none":"block";

        }
    

   

         
    
