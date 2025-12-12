// script.js - Works perfectly with your current HTML
const chatBody   = document.getElementById('chat-body');
const userInput  = document.getElementById('user-input');
const sendBtn    = document.getElementById('send-btn');

// Click send button OR press Enter
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

function sendMessage() {
  const text = userInput.value.trim();
  if (text === '') return;           // don't send empty messages

  // Add user's message
  addMessage(text, 'user');

  // Clear input
  userInput.value = '';

  // Bot replies after a short delay
  setTimeout(() => {
    let reply = "I'm still learning! Try one of the suggestions above or ask about admissions, enrollment, or courses.";

    const lower = text.toLowerCase();

    if (lower.includes('apply') || lower.includes('admission')) {
      reply = "To apply to PUP:<br>1. Visit iapply.pup.edu.ph<br>2. Register and take the PUPCET<br>3. Submit requirements<br>4. Wait for results";
    }
    else if (lower.includes('enroll')) {
      reply = "Enrollment schedule is posted on the official PUP website and Facebook page.<br>First semester: usually June–August<br>Second semester: November–December";
    }
    else if (lower.includes('computer engineering')) {
      reply = "BS Computer Engineering is a 5-year program under the College of Engineering — CHED Center of Development with very high board exam passing rates!";
    }
    else if (lower.includes('located') || lower.includes('campus')) {
      reply = "Main Campus: Sta. Mesa, Manila<br>Branches in Taguig, Quezon City, San Juan, Parañaque, etc.";
    }

    addMessage(reply, 'bot');
  }, 700);
}

function addMessage(text, sender) {
  const msg = document.createElement('div');
  msg.className = `message ${sender}`;
  msg.innerHTML = `
    <div class="avatar">${sender === 'user' ? 'U' : 'P'}</div>
    <div class="bubble">${text}</div>
  `;
  chatBody.appendChild(msg);
  chatBody.scrollTop = chatBody.scrollHeight; // auto-scroll to bottom
}

// Suggestion bubbles
function sendQuick(question) {
  userInput.value = question;
  sendMessage();
}

// Focus input when page loads
window.onload = () => userInput.focus();