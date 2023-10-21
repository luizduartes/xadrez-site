// ---------------- Sistema do Dark Mode ----------------")
const darkMode = "rgb(21, 21, 135)";
const lightMode = "rgb(66, 62, 62)"
const btn = document.querySelector("#btnDarkMode");
const root = document.documentElement;
const darkColor = "#1c1c1c";
const lightColor = "whitesmoke";

// Array de imagens com a class "imagem"
const imagens = document.querySelectorAll(".imagem")
// Array da class "preTitulo" para as linhas antes do Titulo
const preTitulo = document.querySelectorAll(".preTitulo")

const activeDarkMode = localStorage.getItem("activeDarkMode");
// Se o activeDarkMode estiver definido no localStorage e for igual a "true", defina o modo escuro inicialmente
if (activeDarkMode === "true") {
    document.getElementById("indicator").style.cssText = `transform: translateX(78%); background-color: ${darkMode};`
    root.style.setProperty("--second-color", darkColor);
    root.style.setProperty("--main-color", lightColor);
    imagens.forEach(img => {
        img.style.filter = 'invert(0.4)'
    });
    preTitulo.forEach(pre => {
        pre.style.backgroundColor = 'var(--alternative-color)'
    });
} else {
    // Caso contrário, defina o modo claro inicialmente
    document.getElementById("indicator").style.cssText = `background-color: ${lightMode};`
    root.style.setProperty("--second-color", lightColor);
    root.style.setProperty("--main-color", darkColor);
    imagens.forEach(img => {
        img.style.filter = 'invert(0)'
    });
    preTitulo.forEach(pre => {
        pre.style.backgroundColor = '#432818'
    });
}

// Adicione o evento de clique no botão para alternar entre os modos, como você já tem
btn.addEventListener("click", () => {
    const indicator = document.querySelector(".indicator");
    let mode = getComputedStyle(indicator).getPropertyValue("background-color");

    if (mode == darkMode || !activeDarkMode) {
        document.getElementById("indicator").style.cssText = `background-color: ${lightMode};`
        localStorage.setItem("activeDarkMode", false)
        // ... (código do modo claro)
        // Caso contrário, defina o modo claro inicialmente
        document.getElementById("indicator").style.cssText = `background-color: ${lightMode};`
        root.style.setProperty("--second-color", lightColor);
        root.style.setProperty("--main-color", darkColor);
        imagens.forEach(img => {
            img.style.filter = 'invert(0)'
        });
        preTitulo.forEach(pre => {
            pre.style.backgroundColor = '#432818'
        });
    } else {
        localStorage.setItem("activeDarkMode", true)
        // ... (código do modo escuro)
        document.getElementById("indicator").style.cssText = `transform: translateX(78%); background-color: ${darkMode};`
        root.style.setProperty("--second-color", darkColor);
        root.style.setProperty("--main-color", lightColor);
        imagens.forEach(img => {
            img.style.filter = 'invert(0.4)'
        });
        preTitulo.forEach(pre => {
            pre.style.backgroundColor = 'var(--alternative-color)'
        });
    }
});


// ---------------- Sistema do Menu com "aside" ----------------
let menuOn = false;
const menu = document.querySelector("aside");
const fillet = document.querySelector(".fillet");
const btnMenu = document.querySelector("#menuBtn");
const closeMenuBtn = document.querySelector("#closeBtn");

btnMenu.addEventListener("click", () => {
    if(!menuOn) {
        fillet.style.display = 'block';
        menu.style.transform = 'translate(-300px, 0)';
        document.body.style.overflowY = 'hidden';
        menuOn = true;
    }
});

closeMenuBtn.addEventListener("click", () => {
    if(menuOn) {
        fillet.style.display = 'none';
        menu.style.transform = 'translate(0, 0)';
        document.body.style.overflowY = 'visible';
        menuOn = false;
    }
});

fillet.addEventListener("click", () => {
    if(menuOn) {
        fillet.style.display = 'none';
        menu.style.transform = 'translate(0, 0)';
        document.body.style.overflowY = 'visible';
        menuOn = false;
    }
});


// ---------------- NAVBAR MUDAR COM O SCROLL ----------------
const menuBtn = document.getElementById("menuBtn")
const nav = document.getElementById("navbar")
let prevScrollPos = window.scrollY;

window.onscroll = function() {
  const currentScrollPos = window.scrollY;
  
  if (prevScrollPos > currentScrollPos && currentScrollPos <= 200) {
    menuBtn.style.backgroundColor = 'transparent'
    menuBtn.style.color = '#fefffe'
    nav.style.backgroundColor = 'transparent'
  } else {
    menuBtn.style.backgroundColor = 'var(--alternative-color)'
    menuBtn.style.color = '#0a0b0b'
    nav.style.backgroundColor = '#0a0b0b'
  }

  prevScrollPos = currentScrollPos;
}


// ---------------- ANIMAÇÃO DE QUANDO OS TÍTULOS ESTIVEREM NA TELA ----------------
function isElementInViewport(el) {
    let rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

function handleScroll() {
    let elementos = document.querySelectorAll('.mainTitle');

    elementos.forEach(function (elemento) {
        if (isElementInViewport(elemento) && !elemento.classList.contains('animado')) {
            elemento.classList.add('animado');
        }
    });

    // Verifique se todos os elementos estão animados
    let todosAnimados = Array.from(elementos).every(function (elemento) {
        return elemento.classList.contains('animado');
    });

    // Se todos os elementos estiverem animados, remova o event listener de rolagem
    if (todosAnimados) {
        window.removeEventListener('scroll', handleScroll);
    }
}

window.addEventListener('scroll', handleScroll);
handleScroll();
