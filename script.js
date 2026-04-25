function addRecommendation() {
    const nameInput = document.getElementById("rec-name");
    const msgInput = document.getElementById("rec-message");
    const list = document.getElementById("recommendation-list");

    if (msgInput.value.trim() !== "") {
        const newCard = document.createElement("div");
        newCard.className = "rec-card";
        newCard.innerHTML = `"${msgInput.value}"<br><br><small><strong>- ${nameInput.value || 'Anonymous'}</strong></small>`;
        list.appendChild(newCard);
        alert("Thank you! Your recommendation has been added.");
        msgInput.value = "";
        nameInput.value = "";
    } else {
        alert("Please enter a message.");
    }
}