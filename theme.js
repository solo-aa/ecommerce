function toggleTheme(){
  document.body.classList.toggle("dark");
  localStorage.setItem("theme",document.body.classList.contains("dark"));
}
window.addEventListener("load",()=>{
  const saved=localStorage.getItem("theme");
  if(saved==="true"){document.body.classList.add("dark");}
});