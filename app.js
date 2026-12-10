document.addEventListener('DOMContentLoaded', function() {

    // Referencia al enlace de la Llave Pública
    const btnLlavePublica = document.getElementById('link-llave-publica');

    // Descarga de la llave pública: verifica que el archivo exista en el servidor
    if (btnLlavePublica) {
        btnLlavePublica.addEventListener('click', function(event) {
            if (location.protocol === 'file:') return; // en local se descarga directo
            event.preventDefault();
            fetch(btnLlavePublica.getAttribute('href'), { method: 'HEAD', cache: 'no-store' })
                .then(r => {
                    if (!r.ok) throw new Error();
                    const a = document.createElement('a');
                    a.href = btnLlavePublica.getAttribute('href');
                    a.download = btnLlavePublica.getAttribute('download');
                    document.body.appendChild(a); a.click(); a.remove();
                })
                .catch(() => alert('La llave pública aún no está disponible. Inténtalo más tarde.'));
        });
    }

    // Efecto de scroll suave para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== "#" && targetId !== "#link-llave-publica") {
                e.preventDefault();
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});