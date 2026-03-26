document.getElementById("calcular").addEventListener("click", function () {
  const n1 = document.getElementById("nota1").value;
  const n2 = document.getElementById("nota2").value;
  const n3 = document.getElementById("nota3").value;
  const resultado = document.getElementById("resultado");

  // Validação de campos vazios
  if (n1 === "" || n2 === "" || n3 === "") {
    resultado.textContent = "Preencha todas as notas!";
    resultado.style.color = "red";
    return;
  }

  const nota1 = parseFloat(n1);
  const nota2 = parseFloat(n2);
  const nota3 = parseFloat(n3);

  // Validação de números
  if (isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
    resultado.textContent = "Digite apenas números válidos!";
    resultado.style.color = "red";
    return;
  }

  // Validação de intervalo (0 a 10)
  if (
    nota1 < 0 ||
    nota1 > 10 ||
    nota2 < 0 ||
    nota2 > 10 ||
    nota3 < 0 ||
    nota3 > 10
  ) {
    resultado.textContent = "As notas devem estar entre 0 e 10!";
    resultado.style.color = "red";
    return;
  }

  const media = (nota1 + nota2 + nota3) / 3;

  let situacao = "";

  if (media >= 7) {
    situacao = "Aprovado";
    resultado.style.color = "green";
  } else if (media >= 5) {
    situacao = "Recuperação";
    resultado.style.color = "orange";
  } else {
    situacao = "Reprovado";
    resultado.style.color = "red";
  }

  resultado.textContent = "Média: " + media.toFixed(2) + " - " + situacao;
});
