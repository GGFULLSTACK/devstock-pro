import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Dashboard({ onLogout }) {
  const [user, setUser] = useState(null);

  const [products, setProducts] = useState([]);
  const [loadingList, setLoadingList] = useState(true);

  // FORM create
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [price, setPrice] = useState(""); // string
  const [stock, setStock] = useState("");

  const [msg, setMsg] = useState("");

  // EDIT MODE
  const [editingId, setEditingId] = useState(null);

  function moneyToNumber(v) {
    if (v === null || v === undefined) return 0;

    // aceita 99,90 ou 99.90
    const raw = String(v).trim().replace(",", ".");
    const n = Number(raw);

    if (Number.isNaN(n)) return 0;
    return n;
  }

  async function loadProducts() {
    try {
      setLoadingList(true);
      setMsg("");

      const res = await api.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.log(err);
      setMsg("Erro ao carregar produtos.");
    } finally {
      setLoadingList(false);
    }
  }

  function resetForm() {
    setName("");
    setSku("");
    setPrice("");
    setStock("");
    setEditingId(null);
  }

  async function createProduct(e) {
    e.preventDefault();

    try {
      setMsg("");

      const payload = {
        name: name.trim(),
        sku: sku.trim(),
        sale_price: moneyToNumber(price),
        stock: Number(stock || 0),
      };

      await api.post("/products", payload);

      setMsg("✅ Produto cadastrado com sucesso!");
      resetForm();
      loadProducts();
    } catch (err) {
      console.log(err);
      setMsg("❌ Erro ao cadastrar produto.");
    }
  }

  function startEdit(p) {
    setEditingId(p.id);
    setName(p.name ?? "");
    setSku(p.sku ?? "");
    setPrice(String(p.sale_price ?? "0.00"));
    setStock(String(p.stock ?? 0));
    setMsg("");
  }

  async function saveEdit(e) {
    e.preventDefault();
    if (!editingId) return;

    try {
      setMsg("");

      const payload = {
        name: name.trim(),
        sku: sku.trim(),
        sale_price: moneyToNumber(price),
        stock: Number(stock || 0),
      };

      await api.put(`/products/${editingId}`, payload);

      setMsg("✅ Produto atualizado!");
      resetForm();
      loadProducts();
    } catch (err) {
      console.log(err);
      setMsg("❌ Erro ao atualizar produto.");
    }
  }

  async function removeProduct(id) {
    const ok = confirm(`Excluir produto ID ${id}?`);
    if (!ok) return;

    try {
      setMsg("");
      await api.delete(`/products/${id}`);
      setMsg("✅ Produto excluído!");
      loadProducts();
    } catch (err) {
      console.log(err);
      setMsg("❌ Erro ao excluir produto.");
    }
  }

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (u) setUser(JSON.parse(u));
    loadProducts();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={{ margin: 0 }}>DevStock PRO</h2>

        <div style={styles.userBox}>
          <span style={{ opacity: 0.9 }}>
            Logado como: <b>{user?.email}</b>
          </span>

          <button style={styles.btnLogout} onClick={onLogout}>
            Sair
          </button>
        </div>
      </div>

      {/* FORM */}
      <div style={{ ...styles.card, marginBottom: 18 }}>
        <h3 style={{ marginTop: 0, marginBottom: 12 }}>
          ➕ {editingId ? "Editar Produto" : "Cadastrar Produto"}
        </h3>

        <form onSubmit={editingId ? saveEdit : createProduct} style={styles.form}>
          <div style={styles.formRow}>
            <input
              style={styles.input}
              placeholder="Nome do produto"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              style={styles.input}
              placeholder="SKU (ex: MOU-002)"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
              required
            />
          </div>

          <div style={styles.formRow}>
            <input
              style={styles.input}
              placeholder="Preço (ex: 99,90)"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />

            <input
              style={styles.input}
              placeholder="Estoque (ex: 20)"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>

          <button type="submit" style={styles.btnCreate}>
            {editingId ? "Salvar edição" : "Cadastrar"}
          </button>

          {editingId && (
            <button
              type="button"
              style={styles.btnCancel}
              onClick={() => resetForm()}
            >
              Cancelar edição
            </button>
          )}
        </form>
      </div>

      {/* LIST */}
      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <h3 style={{ margin: 0 }}>📦 Produtos</h3>
          <button style={styles.btnReload} onClick={loadProducts}>
            Recarregar
          </button>
        </div>

        {msg && <p style={styles.msg}>{msg}</p>}

        {loadingList ? (
          <p style={{ opacity: 0.8 }}>Carregando...</p>
        ) : products.length === 0 ? (
          <p style={{ opacity: 0.8 }}>Nenhum produto cadastrado.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ID</th>
                <th style={styles.th}>Nome</th>
                <th style={styles.th}>SKU</th>
                <th style={styles.th}>Preço</th>
                <th style={styles.th}>Estoque</th>
                <th style={styles.th}>Ações</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td style={styles.td}>{p.id}</td>
                  <td style={styles.td}>{p.name}</td>
                  <td style={styles.td}>{p.sku}</td>
                  <td style={styles.td}>
                    R$ {Number(p.sale_price ?? 0).toFixed(2)}
                  </td>
                  <td style={styles.td}>{p.stock}</td>
                  <td style={styles.td}>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button style={styles.btnEdit} onClick={() => startEdit(p)}>
                        Editar
                      </button>
                      <button
                        style={styles.btnDelete}
                        onClick={() => removeProduct(p.id)}
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0b1020",
    color: "#fff",
    padding: 24,
    fontFamily: "Arial",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  userBox: {
    display: "flex",
    gap: 12,
    alignItems: "center",
  },
  btnLogout: {
    padding: "10px 14px",
    border: 0,
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
    background: "#ff3b3b",
    color: "#fff",
  },
  card: {
    background: "#121a33",
    borderRadius: 18,
    padding: 18,
    boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  btnReload: {
    padding: "10px 14px",
    border: 0,
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
    background: "#3b82f6",
    color: "#fff",
  },
  msg: {
    padding: 10,
    borderRadius: 10,
    background: "rgba(0,255,120,0.08)",
    border: "1px solid rgba(0,255,120,0.20)",
    marginTop: 10,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 10,
    background: "#0f1733",
    borderRadius: 12,
    overflow: "hidden",
  },
  th: {
    textAlign: "left",
    padding: 12,
    borderBottom: "1px solid rgba(255,255,255,0.08)",
    fontSize: 13,
    opacity: 0.9,
  },
  td: {
    padding: 12,
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    fontSize: 14,
  },

  // FORM styles
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  formRow: {
    display: "flex",
    gap: 10,
  },
  input: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "#0f1733",
    color: "#fff",
    outline: "none",
  },
  btnCreate: {
    width: "100%",
    padding: 14,
    borderRadius: 12,
    border: 0,
    cursor: "pointer",
    fontWeight: 900,
    fontSize: 16,
    background: "#22c55e",
    color: "#fff",
    marginTop: 4,
  },
  btnCancel: {
    width: "100%",
    padding: 12,
    borderRadius: 12,
    border: 0,
    cursor: "pointer",
    fontWeight: 900,
    fontSize: 15,
    background: "#2a355f",
    color: "#fff",
  },
  btnEdit: {
    padding: "9px 14px",
    borderRadius: 10,
    border: 0,
    cursor: "pointer",
    fontWeight: 800,
    background: "#fbbf24",
    color: "#000",
  },
  btnDelete: {
    padding: "9px 14px",
    borderRadius: 10,
    border: 0,
    cursor: "pointer",
    fontWeight: 800,
    background: "#ef4444",
    color: "#fff",
  },
};
