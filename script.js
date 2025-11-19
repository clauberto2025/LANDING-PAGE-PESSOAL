document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('leadForm');

    form.addEventListener('submit', function(event) {
        // Previne o envio padrão do formulário
        event.preventDefault(); 

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;

        // **Ação do Formulário:**
        // Aqui você faria o que precisa com os dados (ex: enviar para um servidor)
        
        console.log(`Dados Coletados: Nome - ${nome}, Email - ${email}`);

        // Exibe uma mensagem para o usuário
        alert(`Obrigado, ${nome}! Sua oferta exclusiva foi enviada para ${email}.`);

        // Limpa o formulário após o envio
        form.reset();
    });
});