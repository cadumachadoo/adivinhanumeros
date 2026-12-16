/* 
Gerador do número aleatório (sempre antes da função 
- senão toda vez que clicar no botão gera um novo número e quebra o jogo)
*/

let num_secreto = Math.floor(Math.random() * 100) + 1; 
let contador = 10;  


function sorteio(){

/* Capturando palpite
parseInt é pra converter o valor em inteiro, ja que .value converte o valor pra string
*/ 
let palpite = parseInt(document.getElementById("palpite").value); 
let msg = document.getElementById("mensagem"); 


/* Validando palpite */ 

if (isNaN(palpite) || palpite < 1 || palpite > 100){
    msg.textContent = "Digite um número entre 1 e 100.";
    return;  
}

/* Comparação palpite com número secreto */ 
if (palpite === num_secreto){
    msg.textContent = "Você acertou!"; 
    document.getElementById("botaoChutar").disabled = true;
    return;
}
else if (palpite > num_secreto){
    msg.textContent = "O número secreto é menor que o palpite!";  
}
else{
    msg.textContent = "O número secreto é maior que o palpite!"; 
}

/* Decremento contador e finalização do jogo! */
contador-- ; 

if (contador === 0){
    document.getElementById("tentativas").textContent = "Fim de jogo! O número era " + num_secreto + ".";
    document.getElementById("botaoChutar").disabled = true; 
    return;     
}    

document.getElementById("tentativas").textContent = "Você tem mais " + contador + " tentativas.";



}