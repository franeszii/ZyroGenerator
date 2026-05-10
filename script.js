
function generate(){
    const text = document.getElementById("text").value;
    const output = document.getElementById("output");

    output.innerHTML = "";

    for(let i=0;i<text.length;i++){
        const span = document.createElement("span");
        span.classList.add("letter");

        const rot = (Math.random()*18)-9;
        const y = (Math.random()*14)-7;

        span.style.transform = `rotate(${rot}deg) translateY(${y}px)`;
        span.style.animationDelay = `${Math.random()}s`;

        span.innerHTML = text[i] === " " ? "&nbsp;" : text[i];

        output.appendChild(span);
    }
}

function copyText(){
    const txt = document.getElementById("text").value;
    navigator.clipboard.writeText(txt);
    alert("Skopiowano!");
}

function clearAll(){
    document.getElementById("text").value = "";
    document.getElementById("output").innerHTML = "";
}
