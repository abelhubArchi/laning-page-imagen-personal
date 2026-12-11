/** Estado global de la interfaz */
export const ui = $state({
	/** true cuando terminó la pantalla de carga */
	ready: false,
	/** el loader solo se muestra en la primera visita de la sesión */
	firstLoad: true,
	menuOpen: false
});
