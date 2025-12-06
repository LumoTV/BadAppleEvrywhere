// content_script.js
function injectPageScript() {
    const s = document.createElement('script');
    s.src = chrome.runtime.getURL('page_inject.js'); // chemin correct
    s.onload = () => s.remove();
    (document.head || document.documentElement).appendChild(s);
}

// Injection initiale
injectPageScript();

// Observer pour SPA
let lastUrl = location.href;
const observer = new MutationObserver(() => {
    if (location.href !== lastUrl) {
        lastUrl = location.href;
        injectPageScript();
    }
});
observer.observe(document, { childList: true, subtree: true });
