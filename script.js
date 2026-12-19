
let scanHistory = [];

function checkURL() {

    let url = document.getElementById("urlInput").value.trim();

    let result = document.getElementById("result");

    if (url === "") {
        result.style.color = "orange";
        result.innerHTML = "Please enter a website URL!";
        return;
    }

    let suspicious = false;
    let reasons = [];

    let lowerURL = url.toLowerCase();

    // Check HTTPS
    if (!lowerURL.startsWith("https://")) {
        suspicious = true;
        reasons.push("Website is not using HTTPS.");
    }

    // Check suspicious keywords
    let keywords = ["login", "verify", "bank", "password", "secure"];

    for (let word of keywords) {
        if (lowerURL.includes(word)) {
            suspicious = true;
            reasons.push("Contains suspicious keyword: " + word);
            break;
        }
    }

    // Check IP address in URL
    if (/https?:\/\/\d{1,3}(\.\d{1,3}){3}/.test(lowerURL)) {
        suspicious = true;
        reasons.push("URL uses an IP address instead of a domain.");
    }

    // Display result
    if (suspicious) {

        scanHistory.push(url + " - Suspicious");
        showHistory();

        result.style.color = "#ff5252";
        result.innerHTML = "⚠️ Potentially Suspicious URL<br><br>" +
            reasons.join("<br>");

    } else {

        scanHistory.push(url + " - No suspicious patterns");
        showHistory();

        result.style.color = "#00e676";
        result.innerHTML = "✓ No Suspicious Patterns Detected";
    }
}

// Display Scan History
function showHistory() {

    let historyList = document.getElementById("historyList");

    historyList.innerHTML = "";

    for (let item of scanHistory) {

        let li = document.createElement("li");

        li.textContent = item;

        historyList.appendChild(li);
    }
}

function clearHistory() {

    scanHistory = [];

    document.getElementById("historyList").innerHTML = "";

    alert("Scan history cleared successfully!");
}
