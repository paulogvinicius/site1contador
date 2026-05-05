// Script básico para envio do formulário e animações simples
document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.sim-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Obrigado! Nossa equipe entrará em contato em breve.');
            form.reset();
        });
    }

    // Efeito de scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});