// Active link in nav (based on current filename)
(function(){
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll('[data-nav]').forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if(href === path) a.classList.add("active");
  });
})();

// Fallback: if Formspree not configured, show a gentle warning on submit
(function(){
  const form = document.querySelector("form[data-contact-form]");
  if(!form) return;

  form.addEventListener("submit", (e) => {
    const action = (form.getAttribute("action") || "").trim();
    if(!action || action.includes("YOUR_FORMSPREE_ID")){
      e.preventDefault();
      alert("Formulaire non configuré. Remplace l’URL Formspree dans l’attribut action (voir instructions dans le code).");
    }
  });
})();
