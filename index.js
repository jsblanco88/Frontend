const app = document.querySelector("#app");
const API_URL = window.APP_CONFIG?.API_SERVER || "http://127.0.0.1:9100";

app.innerHTML = `
  <section class="login-shell" aria-label="Inicio de sesión">
    <div class="form-panel">
      <form class="login-form" novalidate>
        <div class="form-heading">
          <h1>Bienvenido</h1>
        </div>

        <label class="field">
          <span class="field-label">Correo electrónico</span>
          <span class="input-wrap">
            <input id="email" name="email" type="email" autocomplete="email" placeholder="tu@correo.com" required />
          </span>
        </label>

        <label class="field">
          <span class="field-label">Contraseña</span>
          <span class="input-wrap">
            <input id="password" name="password" type="password" autocomplete="current-password" placeholder="Contraseña" minlength="6" required />
          </span>
        </label>

        <button class="submit-button" type="submit">Iniciar sesión</button>
        <p class="form-message" role="status" aria-live="polite"></p>
        <p class="signup"><a href="/users/create">Crear cuenta</a></p>
      </form>
    </div>
  </section>
`;

const form = document.querySelector(".login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const submitButton = document.querySelector(".submit-button");
const message = document.querySelector(".form-message");

function setMessage(text, isSuccess = false) {
  message.textContent = text;
  message.classList.toggle("success", isSuccess);
}

async function loginUser(mail, password) {
  const response = await axios.post(`${API_URL}/api/users/login`, { mail, password });
  return response.data;
}

async function loadUsers() {
  const response = await axios.get(`${API_URL}/api/users`);
  return response.data;
}

async function manageUser(path, method, data) {
  await axios({
    url: `${API_URL}/api/users${path}`,
    method,
    data,
  });
}

function showUsers(currentUser, users) {
  const activeUsers = users.filter((user) => user.is_actived).length;
  const isAdmin = ["admin", "administrador"].includes(currentUser.rol?.toLowerCase());

  app.innerHTML = `
    <section class="users-shell" aria-label="Lista de usuarios">
      <header class="users-header">
        <div>
          <p class="users-kicker">Panel de administración</p>
          <h1>Bienvenido, ${currentUser.nombre}</h1>
          <p class="users-subtitle">Consulta el estado de las cuentas registradas.</p>
        </div>
        <div class="header-actions">
          <button class="logout-button" type="button" id="logout">Cerrar sesión</button>
        </div>
      </header>
      <div class="users-overview">
        <div>
          <span class="overview-label">Usuarios registrados</span>
          <strong>${users.length}</strong>
        </div>
        <div>
          <span class="overview-label">Cuentas activas</span>
          <strong>${activeUsers}</strong>
        </div>
      </div>
      <div class="users-heading">
        <h2>Todos los usuarios</h2>
        <span>${isAdmin ? "Modo administrador" : "Solo lectura"}</span>
      </div>
      <div class="users-list" role="list">
        ${users.map((user) => `
          <article class="user-row" role="listitem">
            <span class="user-avatar" aria-hidden="true">${user.nombre.charAt(0).toUpperCase()}</span>
            <div class="user-info">
              <strong>${user.nombre}</strong>
              <span>${user.mail}</span>
            </div>
            <span class="user-status ${user.is_actived ? "is-active" : "is-inactive"}">
              <span class="status-dot" aria-hidden="true"></span>${user.is_actived ? "Activo" : "Inactivo"}
            </span>
            ${isAdmin ? `
              <div class="user-actions">
                <button class="user-action status-action" type="button" data-action="status" data-id="${user.id}" data-active="${user.is_actived}">${user.is_actived ? "Desactivar" : "Activar"}</button>
                <button class="user-action delete-action" type="button" data-action="delete" data-id="${user.id}">Eliminar</button>
              </div>
            ` : ""}
          </article>
        `).join("")}
      </div>
    </section>
  `;

  document.querySelector("#logout").addEventListener("click", () => window.location.reload());

  if (!isAdmin) return;

  document.querySelectorAll("[data-action='status'], [data-action='delete']").forEach((button) => {
    button.addEventListener("click", async () => {
      const isDelete = button.dataset.action === "delete";
      const isActive = button.dataset.active === "true";
      const action = isDelete ? "eliminar" : isActive ? "desactivar" : "activar";
      if (!window.confirm(`¿Quieres ${action} este usuario?`)) return;
      try {
        const path = isDelete ? `/${button.dataset.id}` : `/${button.dataset.id}/${isActive ? "deactivate" : "reactivate"}`;
        await manageUser(path, isDelete ? "DELETE" : "PATCH");
        await loadAndShowUsers(currentUser);
      } catch (error) {
        setMessage(error.message);
      }
    });
  });
}

async function loadAndShowUsers(currentUser) {
  showUsers(currentUser, await loadUsers());
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  setMessage();

  if (!emailInput.validity.valid) {
    emailInput.focus();
    setMessage("Escribe un correo electrónico válido.");
    return;
  }

  if (!passwordInput.validity.valid) {
    passwordInput.focus();
    setMessage("La contraseña debe tener al menos 6 caracteres.");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Comprobando...";

  try {
    const session = await loginUser(emailInput.value.trim(), passwordInput.value);
    const usersData = await loadUsers();
    localStorage.setItem("authUser", JSON.stringify(session.user));
    showUsers(session.user, usersData);
  } catch (error) {
    submitButton.disabled = false;
    submitButton.textContent = "Iniciar sesión";
    const errorMessage = error.response?.data?.message
      || (error.request && !error.response
        ? "No se pudo conectar con la API. Verifica que el servidor esté activo."
        : error.message);
    setMessage(errorMessage || "No se pudo iniciar sesión.");
  }
});
