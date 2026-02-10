const sobre = document.getElementById('sobre');
const siBtn = document.getElementById('siBtn');
const noBtn = document.getElementById('noBtn');
const mensaje = document.getElementById('mensaje');
let noClickCount = 0;

sobre.addEventListener('click', () => {
    if(!sobre.classList.contains('open')){
        sobre.classList.add('open');
    }
});

noBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    noClickCount++;
    
    const phrases = [
        "¿segura que no quieresh?",
        "¿segurísima????",
        "xfiiiiiii", 
        "amochi, puedo explotar",
        "amochi xfiiii"
    ];

    if (noClickCount <= phrases.length) {
        mensaje.textContent = phrases[noClickCount - 1];
    } else {
        mensaje.textContent = "amochi, me has obligado a esto";
        noBtn.style.display = "none";
    }

    let currentSize = parseFloat(window.getComputedStyle(siBtn).fontSize);
    siBtn.style.fontSize = `${currentSize + 5}px`;
    siBtn.style.padding = `${parseFloat(window.getComputedStyle(siBtn).paddingTop) + 2}px ${parseFloat(window.getComputedStyle(siBtn).paddingRight) + 5}px`;
});

siBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mensaje.style.color = "#1976d2"; 
    mensaje.innerHTML = "awww amochi, yo sabía que dirías que chi, te AMOOOO 💙";
    crearcorazonezx();
    document.querySelector('.buttons').style.display = 'none';
});

function crearcorazonezx() {
    const interval = setInterval(() => {
        const corazon = document.createElement('div');
        corazon.classList.add('corazon');
        corazon.innerHTML = '💙'; 
        
        corazon.style.left = Math.random() * 100 + "vw";

        corazon.style.fontSize = Math.random() * 20 + 20 + "px"; 

        corazon.style.animationDuration = Math.random() * 2 + 3 + "s";
        
        document.body.appendChild(corazon);
        
        setTimeout(() => {
            corazon.remove();
        }, 5000);
    }, 150);

  
    setTimeout(() => {
        clearInterval(interval);
    }, 10000); 
}