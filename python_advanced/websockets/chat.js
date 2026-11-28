const socket = new WebSocket("ws://localhost:8000/ws");

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");
const statusElement = document.getElementById("status");

function addMessage(text, type) {
    const item = document.createElement("li");
    item.textContent = text;
    item.className = type;
    messages.appendChild(item);
    messages.scrollTop = messages.scrollHeight;
}

function setStatus(text, online) {
    statusElement.textContent = text;
    statusElement.className = online ? "status online" : "status offline";
}

socket.onopen = () => setStatus("Connected", true);
socket.onclose = () => setStatus("Disconnected", false);
socket.onerror = () => setStatus("Connection error", false);

socket.onmessage = (event) => {
    addMessage(event.data, "received");
};

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (text === "" || socket.readyState !== WebSocket.OPEN) {
        return;
    }
    socket.send(text);
    addMessage(text, "sent");
    input.value = "";
});
