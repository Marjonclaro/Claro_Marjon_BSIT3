const ACCOUNTS = {
  admin: { password: "admin123", role: "admin" },
  staff: { password: "staff123", role: "staff" },
  viewer: { password: "viewer123", role: "viewer" }
};

const VALID_ROLES = ["admin", "staff", "viewer"];

const ROLE_DASHBOARDS = {
  admin: "admin-dashboard.html",
  staff: "staff-dashboard.html",
  viewer: "viewer-dashboard.html"
};

function login(username, password) {
  const account = ACCOUNTS[username];
  if (!account || account.password !== password) {
    return null;
  }

  const session = { username: username, role: account.role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) {
    return null;
  }

  try {
    const session = JSON.parse(savedSession);
    if (session && typeof session.username === "string" && VALID_ROLES.includes(session.role)) {
      return session;
    }
  } catch {
    // If the saved text isn't valid JSON, treat it as signed out.
  }

  return null;
}

function requireRole(requiredRole) {
  const session = getSession();
  if (!session) {
    window.location.href = "../index.html";
    return;
  }

  if (session.role !== requiredRole) {
    const ownDashboard = ROLE_DASHBOARDS[session.role];
    if (ownDashboard) {
      window.location.href = ownDashboard;
    } else {
      window.location.href = "../index.html";
    }
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}