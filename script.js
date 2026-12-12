function seleccionarSegmento(numeroSegmento) {
    document.getElementById('selector-segmento').classList.add('oculto');
    document.getElementById('app-principal').classList.remove('oculto');

    document.getElementById('vista-segmento-1').classList.add('oculto');
    document.getElementById('vista-segmento-2').classList.add('oculto');
    document.getElementById('vista-segmento-3').classList.add('oculto');

    const vistaActiva = document.getElementById(`vista-segmento-${numeroSegmento}`);
    if (vistaActiva) {
        vistaActiva.classList.remove('oculto');
    }

    window.scrollTo(0, 0);
}

function volverASeleccion() {
    document.getElementById('app-principal').classList.add('oculto');
    document.getElementById('selector-segmento').classList.remove('oculto');
}

function irAlInicio() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    mostrarAlerta('Estás en el inicio de tu perfil');
}

function mostrarAlerta(mensaje) {
    const toast = document.getElementById('toast');
    toast.textContent = mensaje;
    toast.classList.remove('oculto');

    clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => {
        toast.classList.add('oculto');
    }, 2500);
}

document.getElementById('input-busqueda').addEventListener('keypress', function (e) {
    if (e.key === 'Enter' && this.value.trim() !== '') {
        mostrarAlerta(`Buscando: "${this.value}" en el huerto...`);
        this.value = '';
    }
});
