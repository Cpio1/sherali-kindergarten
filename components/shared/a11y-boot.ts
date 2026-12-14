/** Ключ localStorage с настройками версии для слабовидящих (см. a11y-store.ts). */
export const A11Y_STORAGE_KEY = "sherali-a11y";

/**
 * Тот же код, что и apply(), но строкой — выполняется в <head> до первой отрисовки,
 * чтобы выбранный режим не «мигал» стандартным оформлением при загрузке.
 */
export const a11yBootScript = `try{var s=JSON.parse(localStorage.getItem('${A11Y_STORAGE_KEY}')||'null');if(s){var d=document.documentElement;if(s.font===150||s.font===200)d.setAttribute('data-a11y-font',String(s.font));if(s.scheme==='bw'||s.scheme==='yellow'||s.scheme==='dark')d.setAttribute('data-a11y-scheme',s.scheme);if(s.images===false)d.setAttribute('data-a11y-images','off');if(s.motion===false){d.setAttribute('data-a11y-motion','off');d.classList.remove('motion')}}}catch(e){}`;
