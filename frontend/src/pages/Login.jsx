import { useState } from "react";
import { api } from "../services/api";


export default function Login({ onLogin }) {
  const [email, setEmail] = useState("admin@devstock.com");
  const [password, setPassword] = useState("123456");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const res = await api.post("/auth/login", { email, password });

      const { token, user } = res.data;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      onLogin();
    } catch (err) {
      console.log(err);
      setMsg("Login inválido ou erro no servidor.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.wrap}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={{ marginBottom: 8 }}>DevStock PRO</h2>
        <p style={{ marginBottom: 20, opacity: 0.8 }}>Acesse o sistema</p>

        <label style={styles.label}>Email</label>
        <input
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label style={styles.label}>Senha</label>
        <input
          style={styles.input}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} disabled={loading}>
          {loading ? "Entrando..." : "Entrar"}
        </button>

        {msg && <p style={{ marginTop: 12, color: "#ff6b6b" }}>{msg}</p>}
      </form>
    </div>
  );
}

const styles = {
  wrap: {
    minHeight: "100vh",
    display: "grid",
    placeItems: "center",
    background: "#0b1020",
    color: "#fff",
    padding: 16,
  },
  card: {
    width: "100%",
    maxWidth: 360,
    padding: 24,
    borderRadius: 16,
    background: "#121a33",
    boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
  },
  label: { display: "block", marginBottom: 6, marginTop: 12 },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "1px solid #2a355f",
    background: "#0f1733",
    color: "#fff",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: 12,
    marginTop: 18,
    border: 0,
    borderRadius: 10,
    background: "#3b82f6",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
};
