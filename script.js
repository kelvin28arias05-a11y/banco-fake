let saldo = 1000;

function atualizarSaldo() {
  document.getElementById("saldo").textContent = "R$ " + saldo.toFixed(2);
}

function entrar() {
  const user = document.getElementById("user").value;
  const senha = document.getElementById("senha").value;

  if (user === "" || senha === "") {
    alert("Preencha os campos");
    return;
  }

  document.getElementById("login").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
}

function sair() {
  document.getElementById("login").style.display = "block";
  document.getElementById("dashboard").style.display = "none";
}

function enviar() {
  let valor = Number(document.getElementById("valor").value);

  if (valor <= 0 || valor > saldo) {
    alert("Valor inválido");
    return;
  }

  saldo -= valor;
  adicionarExtrato("- R$ " + valor);
  atualizarSaldo();
}

function receber() {
  let valor = Number(document.getElementById("valor").value);

  if (valor <= 0) {
    alert("Valor inválido");
    return;
  }

  saldo += valor;
  adicionarExtrato("+ R$ " + valor);
  atualizarSaldo();
}

function adicionarExtrato(texto) {
  const lista = document.getElementById("extrato");
  const item = document.createElement("li");
  item.textContent = texto;
  lista.prepend(item);
}

function limpar() {
  document.getElementById("extrato").innerHTML = "";
}

window.onload = atualizarSaldo;