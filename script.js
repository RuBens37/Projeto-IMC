document.getElementById("calcular").addEventListener("click", function () {
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value.replace(",", "."));

  if (!peso || !altura) {
    alert("Preencha peso e altura corretamente!");
    return;
  }

  const imc = (peso / (altura * altura)).toFixed(2);
  document.getElementById("valor").innerHTML = `<span class="numero">${imc.replace(".", ",")}</span> <span class="texto">Seu IMC</span>`;

  let classificacao = "";
  if (imc < 18.5) {
    classificacao = "Você está abaixo do peso!";
  } else if (imc < 25) {
    classificacao = "Você está no peso ideal!";
  } else if (imc < 30) {
    classificacao = "Você está com sobrepeso!";
  } else if (imc < 35) {
    classificacao = "Você está com obesidade grau I";
  } else if (imc < 40) {
    classificacao = "Você está com obesidade grau II";
  } else {
    classificacao = "Você está com obesidade grau III";
  }

  document.getElementById("classificacao").innerText = classificacao;
});