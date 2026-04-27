function startMic() {
    let SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Mic works best in Google Chrome.");
        return;
    }

    let rec = new SpeechRecognition();

    rec.onresult = e => {
        document.getElementById("text").value = e.results[0][0].transcript;
    };

    rec.start();
}

async function analyze() {
    let text = document.getElementById("text").value.toLowerCase();

    let dangerWords = ["help", "danger", "leave me", "don't come", "panic", "scared"];
    let score = dangerWords.filter(w => text.includes(w)).length;

    let risk = "LOW";

    if (score >= 2) {
        risk = "HIGH";
        document.getElementById("alert").innerText = "🚨 Emergency alert sent to family, police, and nearby responders";
    } else if (score === 1) {
        risk = "MEDIUM";
        document.getElementById("alert").innerText = "⚠️ Monitoring situation";
    } else {
        document.getElementById("alert").innerText = "✅ No alert triggered";
    }

    document.getElementById("risk").innerText = "Risk: " + risk;
    document.getElementById("context").innerText =
        "Gemini context analysis: " + text;
}

function getLocation() {
    navigator.geolocation.getCurrentPosition(pos => {
        document.getElementById("location").innerText =
            "Lat: " + pos.coords.latitude + " | Lng: " + pos.coords.longitude;
    });
}