const button = document.querySelector("[data-button]");
const buttonText = button.querySelector("p");
const text = document.querySelector("[data-p]");
buttonText.textContent = "text";

const img = document.querySelector("#myImage");
img.src =
    "https://th.bing.com/th/id/OIP.hVzdTDektrtZU2h8g2nAPwHaE9?w=274&h=183&c=7&r=0&o=7&pid=1.7&rm=3";
  
const google = document.querySelector("#myGithub")
google.href = "https://www.google.com/?hl=uk";
    
const cat = document.querySelector("#myCat")
cat.alt = "dog"

const list = document.querySelector("[data-list]");
const li = list.querySelector("li");
li.textContent = "text";
