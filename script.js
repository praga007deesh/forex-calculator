let mode = "price";

function setMode(selectedMode) {
  mode = selectedMode;
  document.getElementById("priceMode").style.display =
    mode === "price" ? "block" : "none";
  document.getElementById("pipMode").style.display =
    mode === "pip" ? "block" : "none";
}

function calculate() {
  const pair = document.getElementById("pair").value;
  const lot = parseFloat(document.getElementById("lot").value) || 0;

  const pipSize =
    pair === "USDJPY" || pair === "XAUUSD" ? 0.01 : 0.0001;

  const pipValue = lot * 10;

  let profit = 0;
  let loss = 0;

  if (mode === "price") {
    const entry = parseFloat(document.getElementById("entry").value) || 0;
    const exit = parseFloat(document.getElementById("exit").value) || 0;
    const sl = parseFloat(document.getElementById("sl").value) || 0;

    profit = Math.abs(exit - entry) / pipSize * pipValue;
    loss = Math.abs(entry - sl) / pipSize * pipValue;

  } else {
    const profitPips = parseFloat(document.getElementById("profitPips").value) || 0;
    const lossPips = parseFloat(document.getElementById("lossPips").value) || 0;

    profit = profitPips * pipValue;
    loss = lossPips * pipValue;
  }

  document.getElementById("pipValue").innerText = pipValue.toFixed(2);
  document.getElementById("profit").innerText = profit.toFixed(2);
  document.getElementById("loss").innerText = loss.toFixed(2);
}
