if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("sw.js")
      .then((reg) => console.log("Service Worker registered:", reg.scope))
      .catch((err) => console.error("Service Worker registration failed:", err));
  });
}

// Fetch and display posts
fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
  .then((res) => res.json())
  .then((data) => {
    const section = document.createElement("section");
    section.innerHTML = "<h2>Latest Posts</h2>" +
      data.map(post => `<p>${post.title}</p>`).join('');
    document.querySelector(".main-section").appendChild(section);
  })
  .catch(() => {
    // Load offline fallback message
    fetch("offline-message.json")
      .then(res => res.json())
      .then(data => {
        const section = document.createElement("section");
        section.innerHTML = `<div class="offline-msg">${data.message}</div>`;
        document.querySelector(".main-section").appendChild(section);
      });
  });
