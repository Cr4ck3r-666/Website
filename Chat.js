let user = "";

function renderChat()
{
    const chatDiv = document.getElementById("chat-box");
    const chatDivelement = document.createElement("div");
    chatDivelement.className = "chat-box";

    chatDivelement.innerHTML = `
        <hr>
        <h2>Chat (logged at: <span id="activeNick"></span>)</h2>
        <div id="message"></div>
        <hr>
        <div>
            <textarea id="messageInput" rows="3" placeholder="Message..."></textarea>
        </div>
        <div>
            <button onclick="sendMessage()">Send</button>            
        </div>`;

    chatDiv.appendChild(chatDivelement);   
}

function joinToChat() 
{
    const nickInput = document.getElementById("nickInput");
    user = nickInput.value.trim();

    if (user === "") 
    {
        alert("Nick can't be empty!");
        return;
    }
    renderChat();
    // Przełączanie widoków
    document.getElementById("login-box").style.display = "none";
    document.getElementById("chat-box").style.display = "block";
    document.getElementById("activeNick").textContent = user;

    // Wczytanie starych wiadomości z pamięci i przewinięcie na dół
    readMesseges();
    moveDown();
}

// Funkcja wysyłania wiadomości
function sendMessage()
{
    const textarea = document.getElementById("messageInput");
    const textareaValue = textarea.value.trim();

    if (textareaValue === "") return;

    // Pobranie aktualnej daty i godziny
    const now = new Date();
    const dateTime = now.toLocaleString("pl-PL", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    // Tworzenie obiektu wiadomości
    const newMessage = {
        nick: user,
        tekst: textareaValue,
        czas: dateTime
    };

    // Zapis do localStorage
    let history = JSON.parse(localStorage.getItem("chat_history")) || [];
    history.push(newMessage);
    localStorage.setItem("chat_history", JSON.stringify(history));

    // Aktualizacja widoku i czyszczenie pola tekstowego
    renderMessage(newMessage);
    textarea.value = "";
    moveDown();
}

// Wyświetlanie pojedynczej wiadomości na ekranie
function renderMessage(msg) 
{
    const messagesDiv = document.getElementById("messages");
    const messageElement = document.createElement("div");
    messageElement.className = "message";

    messageElement.innerHTML = `
                <div class="meta">
                    <h3>
                        <span class="nick">${escapeHTML(msg.nick)}</span> 
                        <span class="data">[${msg.czas}]</span>
                    </h3>
                </div>
                <h4>
                    <span class="text">${escapeHTML(msg.tekst)}</span>
                </h4>`;

    messagesDiv.appendChild(messageElement);
}

// Wczytywanie całej historii wiadomości
function readMesseges() {
    const history = JSON.parse(localStorage.getItem("chat_history")) || [];
    document.getElementById("messages").innerHTML = ""; // czyszczenie kontenera
    history.forEach(renderMessage);
}

// Automatyczne przewijanie okna czatu na dół
function moveDown() {
    const messagesDiv = document.getElementById("messages");
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Zabezpieczenie przed wpisywaniem kodu HTML (XSS)
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g,
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// Obsługa wysyłania wiadomości klawiszem Enter (bez Shifta)
document.getElementById("messageInput").addEventListener("keydown", function (event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault(); // zapobiega przejściu do nowej linii
        sendMessage();
    }
});


