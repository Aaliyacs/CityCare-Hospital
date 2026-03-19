// Chat functionality
const askAiBtn = document.getElementById('askAiBtn');
const symptomInput = document.getElementById('symptomInput');
const chatHistory = document.getElementById('chatHistory');

// Function to add a message to the chat
function addMessage(content, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Parse markdown if it's an AI message using marked library if available
    if (sender === 'ai' && typeof marked !== 'undefined') {
        contentDiv.innerHTML = marked.parse(content);
    } else {
        contentDiv.textContent = content;
    }
    
    messageDiv.appendChild(contentDiv);
    chatHistory.appendChild(messageDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Function to show typing indicator
function showTypingIndicator() {
    const indicatorDiv = document.createElement('div');
    indicatorDiv.className = 'typing-indicator id-typing';
    indicatorDiv.innerHTML = `
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
    `;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message id-typing-container';
    messageDiv.appendChild(indicatorDiv);
    
    chatHistory.appendChild(messageDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Function to remove typing indicator
function removeTypingIndicator() {
    const typingContainer = document.querySelector('.id-typing-container');
    if (typingContainer) {
        typingContainer.remove();
    }
}

// Handle asking the AI
askAiBtn.addEventListener('click', async () => {
    const text = symptomInput.value.trim();
    if (!text) return;
    
    // 1. Add user message
    addMessage(text, 'user');
    symptomInput.value = '';
    askAiBtn.disabled = true;
    
    // 2. Show typing indicator
    showTypingIndicator();
    
    try {
        // Here you would typically call your backend API which then calls the Gemini API
        // For demonstration, we'll simulate an API call delay and a mock AI response
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
        
        let response = generateMockResponse(text);
        
        // 3. Remove typing indicator and show AI response
        removeTypingIndicator();
        addMessage(response, 'ai');
        
    } catch (error) {
        console.error('Error fetching AI response:', error);
        removeTypingIndicator();
        addMessage("I apologize, but I am currently unable to connect to the medical database. Please try again later or book a general checkup.", 'ai');
    } finally {
        askAiBtn.disabled = false;
    }
});

// Allow hitting Enter to send
symptomInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        askAiBtn.click();
    }
});

// A simple mock response generator for demonstration
function generateMockResponse(input) {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('headache') || lowerInput.includes('migraine') || lowerInput.includes('blur')) {
        return "Based on your description of headaches and potential vision issues, I recommend scheduling a visit with our **Neurology** department.\n\nDr. Michael Chen specializes in complex brain disorders and neurological symptoms. I've highlighted the Neurology option for you in the booking form below.\n\n*Note: If your headache is sudden and severely painful (like a \"thunderclap\"), please seek emergency care immediately.*";
    } else if (lowerInput.includes('heart') || lowerInput.includes('chest') || lowerInput.includes('palpitation') || lowerInput.includes('breath')) {
         return "Symptoms involving the chest, heart rate, or shortness of breath should be evaluated by our **Cardiology** department.\n\nDr. Aris Thorne is our Senior Cardiologist with 15+ years of experience. Please select Cardiology when booking your appointment.\n\n**CRITICAL:** If you are experiencing severe chest pain, radiating pain to your arm or jaw, or severe shortness of breath, please call emergency services (911) immediately rather than booking an appointment.";
    } else if (lowerInput.includes('child') || lowerInput.includes('baby') || lowerInput.includes('kid') || lowerInput.includes('fever')) {
        return "For children's health concerns, our **Pediatrics** department is best suited to help.\n\nDr. Sarah Jenkins is dedicated to providing compassionate care for children of all ages. I recommend selecting Pediatrics in the booking form.\n\nPlease ensure your child stays hydrated while waiting for the appointment.";
    } else {
        return "Thank you for sharing your symptoms. Because your description doesn't point to one specific specialty, I recommend starting with a **General Checkup**.\n\nOur general practitioners can perform a comprehensive evaluation and, if necessary, provide a direct referral to the appropriate specialist.\n\nPlease select 'General Checkup' in the booking section below, and our staff will prioritize your appointment.";
    }
}


// Handle appointment form submission
document.getElementById('hospitalForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const service = document.getElementById('service').value;
    const messageDiv = document.getElementById('bookingMessage');
    const submitBtn = this.querySelector('button[type="submit"]');
    
    // Simple validation
    if(!name || !email || !service) {
        messageDiv.innerHTML = `<p style="color: #d90429; padding: 10px; background: #fff0f0; border-radius: 8px; border-left: 4px solid #d90429;"><i class="fa-solid fa-circle-exclamation"></i> Please fill in all fields.</p>`;
        return;
    }

    // Change button state
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
    submitBtn.disabled = true;
    
    // Simulate a successful submission to a backend
    setTimeout(() => {
        let departmentName = "";
        switch(service) {
            case 'cardiology': departmentName = 'Cardiology'; break;
            case 'pediatrics': departmentName = 'Pediatrics'; break;
            case 'neurology': departmentName = 'Neurology'; break;
            case 'general': departmentName = 'General Checkup'; break;
        }

        messageDiv.innerHTML = `
        <div style="background: #e8f5e9; padding: 15px; border-radius: 8px; border-left: 4px solid #28a745; margin-top: 15px;">
            <p style="color: #2e7d32; margin: 0; font-weight: bold;"><i class="fa-solid fa-circle-check"></i> Request Confirmed!</p>
            <p style="color: #1b5e20; margin: 5px 0 0 0; font-size: 0.95rem;">Thank you, ${name}. We have received your request for the <strong>${departmentName}</strong> department. We will contact you at ${email} shortly with available times.</p>
        </div>`;
        
        this.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1500);
});

// Add smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
            window.scrollTo({
                 top: offsetPosition,
                 behavior: "smooth"
            });
        }
    });
});