function connectWallet() {
  document.getElementById("status").innerText = "Wallet Connected";
  document.getElementById("status").className = "value green";
}

function disconnectWallet() {
  document.getElementById("status").innerText = "Not Connected";
  document.getElementById("status").className = "value red";
}