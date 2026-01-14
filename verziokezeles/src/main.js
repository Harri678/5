const form = document.getElementById("regisztracioForm")

form.addEventListener("submit", function(e){
  e.preventDefault()

  form.reset()
  document.getElementById("uzenet").style.display = "block"
})