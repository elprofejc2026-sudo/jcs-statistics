document.addEventListener('DOMContentLoaded', () => {
    const btnWhatsapp = document.getElementById('btn-whatsapp');
    
    const telefono = "51921132559"; 
    const mensaje = encodeURIComponent("Hola Prof. Juan Carlos, me interesa solicitar información sobre la asesoría estadística con JC's Statistics.");

    if (btnWhatsapp) {
        btnWhatsapp.href = `https://wa.me/${telefono}?text=${mensaje}`;
        btnWhatsapp.target = "_blank";
    }
});