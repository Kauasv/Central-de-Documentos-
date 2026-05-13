
/*##############################################
--------Função para implantação do dark mode --
##################################################
*/
const btn = document.getElementById("toggle-theme");

// Verifica se já existe preferência salva
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  btn.textContent = "☀️ Light Mode";
} else {
  btn.textContent = "🌙 Dark Mode";
}

// Alterna e salva a preferência
btn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    btn.textContent = "☀️ Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    btn.textContent = "🌙 Dark Mode";
  }
});

/*##############################################
--------Função para o botão voltar ao topo -----
##################################################
*/
const backToTopButton = document.getElementById("back-to-top"); 
