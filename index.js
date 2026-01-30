function connectWallet() {
  document.getElementById("status").innerText = "Connected";
  document.getElementById("status").className = "value green";

  document.getElementById("address").innerText =
    "0xA3F9...9C21";

  document.getElementById("network").innerText =
    "Ethereum Mainnet";

  document.getElementById("balance").innerText =
    "2.45 ETH";
}

function disconnectWallet() {
  document.getElementById("status").innerText = "Not Connected";
  document.getElementById("status").className = "value red";

  document.getElementById("address").innerText = "---";
  document.getElementById("network").innerText = "---";
  document.getElementById("balance").innerText = "---";
}