function modeExibition() {
    const dataSistema = new Date();

    const hora = dataSistema.getHours();

    if (hora >= 6 && hora <= 18) {
        // eslint-disable-next-line no-undef
        const root = document.documentElement;
        root.style.setProperty("--bg-body", "#fff");
        root.style.setProperty("--bg-primary", "#000");
    }
}

export default modeExibition;