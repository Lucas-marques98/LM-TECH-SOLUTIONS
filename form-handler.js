// form-handler.js

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
});

async function handleFormSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const formValues = Object.fromEntries(formData.entries());
    
    // Mostrar loading
    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;
    submitButton.disabled = true;
    submitButton.textContent = 'Enviando...';
    
    try {
        // Enviar dados para o Google Sheets
        await saveToGoogleSheets(formValues);
        
        // Mensagem de sucesso
        showAlert('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
        form.reset();
    } catch (error) {
        console.error('Erro ao enviar formulário:', error);
        showAlert('Ocorreu um erro ao enviar sua mensagem. Por favor, tente novamente mais tarde.', 'error');
    } finally {
        // Restaurar botão
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
    }
}

async function saveToGoogleSheets(data) {
    // URL do seu Google Apps Script (você precisará criar isso - instruções abaixo)
    const scriptURL = 'https://script.google.com/macros/s/AKfycbznYg5xdH91EgVQ7xymY5QmcjtKMzsHsl9heqTIEOrZLK4YYy_pDqdeS9PKM3N0h-8/exec';
    
    const response = await fetch(scriptURL, {
        method: 'POST',
        body: JSON.stringify(data),
        headers: {
            'Content-Type': 'application/json'
        }
    });
    
    if (!response.ok) {
        throw new Error('Falha ao enviar dados');
    }
    
    return response.json();
}

function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `form-alert form-alert-${type}`;
    alertDiv.textContent = message;
    
    // Estilos básicos para o alerta (você pode personalizar no CSS)
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.padding = '15px 20px';
    alertDiv.style.backgroundColor = type === 'success' ? '#4CAF50' : '#F44336';
    alertDiv.style.color = 'white';
    alertDiv.style.borderRadius = '4px';
    alertDiv.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    alertDiv.style.zIndex = '10000';
    alertDiv.style.animation = 'fadeIn 0.3s ease-in-out';
    
    document.body.appendChild(alertDiv);
    
    // Remover após 5 segundos
    setTimeout(() => {
        alertDiv.style.animation = 'fadeOut 0.3s ease-in-out';
        setTimeout(() => alertDiv.remove(), 300);
    }, 5000);
}

// Adicione ao seu CSS (ou no style tag existente):
/*
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeOut {
    from { opacity: 1; transform: translateY(0); }
    to { opacity: 0; transform: translateY(-20px); }
}
*/