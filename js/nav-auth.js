import { watchAuth, logOut } from "./auth.js";

export function initNavAuth() {
  const greetingEl = document.getElementById("user-greeting");
  const dropdownEl = document.getElementById("user-dropdown");
  if (!greetingEl || !dropdownEl) return;

  watchAuth(async (user) => {
    if (user) {
      const displayName = user.displayName || "User";
      greetingEl.innerHTML = `
        <i class="fa-solid fa-user-circle text-xl mr-2"></i>
        Hello, ${displayName}
      `;
      greetingEl.classList.remove("hidden");

      dropdownEl.innerHTML = `
        <a href="account.html" class="block px-4 py-2 hover:bg-primary hover:text-white">Account</a>
        <button id="logout-btn" class="block w-full text-left px-4 py-2 hover:bg-red-100 hover:text-red-700">Logout</button>
      `;
      dropdownEl
        .querySelector("#logout-btn")
        ?.addEventListener("click", async () => {
          const result = await logOut();
          if (result.success) {
            window.showToast("Logged out successfully!", "success");
            setTimeout(() => (location.href = "index.html"), 1000);
          } else {
            window.showToast("Logout failed", "error");
          }
        });
    } else {
      greetingEl.innerHTML = `
        <i class="fa-solid fa-user-circle text-xl mr-2"></i>
        Hello, Guest
      `;
      greetingEl.classList.remove("hidden");

      dropdownEl.innerHTML = `
        <a href="login.html" class="block px-4 py-2 hover:bg-primary hover:text-white">Sign In</a>
      `;
    }
  });

  // Toggle dropdown
  greetingEl.addEventListener("click", () => {
    dropdownEl.classList.toggle("hidden");
  });

  // Hide on outside click
  document.addEventListener("click", (e) => {
    if (!greetingEl.contains(e.target)) {
      dropdownEl.classList.add("hidden");
    }
  });
}
