import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";

function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadData = async () => {
      const res = await API.get("/customers");
      setCustomers(res.data);
    };
    loadData();
  }, []);

  const addCustomer = async () => {
    if (!name.trim()) { alert("Customer name required"); return; }
    const res = await API.post("/customers", { name });
    const newCustomer = res.data;
    if (amount && Number(amount) > 0) {
      await API.post(`/customers/${newCustomer._id}/transactions`, {
        type: "purchase", amount: Number(amount),
      });
    }
    setName("");
    setAmount("");
    const updated = await API.get("/customers");
    setCustomers(updated.data);
  };

  const calculateTotals = (transactions) => {
    let purchased = 0, paid = 0;
    transactions.forEach((t) => {
      if (t.type === "purchase") purchased += t.amount;
      if (t.type === "payment") paid += t.amount;
    });
    return { purchased, paid, balance: purchased - paid };
  };

  // Filter by search
  const filtered = customers.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  // Sort: non-zero balance first, zero balance at bottom
  const sorted = [...filtered].sort((a, b) => {
    const balA = calculateTotals(a.transactions).balance;
    const balB = calculateTotals(b.transactions).balance;
    if (balA === 0 && balB !== 0) return 1;
    if (balA !== 0 && balB === 0) return -1;
    return 0;
  });

  const allTotals = customers.map((c) => calculateTotals(c.transactions));
  const grandPurchased = allTotals.reduce((s, t) => s + t.purchased, 0);
  const grandPaid      = allTotals.reduce((s, t) => s + t.paid, 0);
  const grandBalance   = allTotals.reduce((s, t) => s + t.balance, 0);

  const s = {
    shell: { minHeight: "100vh", background: "#F0F2F5", fontFamily: "'Segoe UI', sans-serif" },
    navbar: {
      background: "#1C2B4A", padding: "0 16px", height: "54px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    },
    brandWrap: { display: "flex", alignItems: "center", gap: "10px" },
    brandDot: {
      width: "28px", height: "28px", background: "#3B82F6", borderRadius: "7px",
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px",
    },
    brandName: { fontSize: "15px", fontWeight: 700, color: "#FFF", letterSpacing: "0.3px" },
    navMeta: { fontSize: "12px", color: "#8A9BB5", fontFamily: "monospace" },
    main: { maxWidth: "860px", margin: "0 auto", padding: "20px 12px" },

    summaryGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px", marginBottom: "16px" },
    card: { background: "#FFF", borderRadius: "10px", border: "1px solid #E2E8F0", padding: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" },
    cardLabel: { fontSize: "10px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.7px", color: "#94A3B8", marginBottom: "5px" },
    cardValDefault: { fontSize: "17px", fontWeight: 700, color: "#1C2B4A", fontFamily: "monospace" },
    cardValGreen:   { fontSize: "17px", fontWeight: 700, color: "#16A34A", fontFamily: "monospace" },
    cardValRed:     { fontSize: "17px", fontWeight: 700, color: "#DC2626", fontFamily: "monospace" },

    addCard: { background: "#FFF", borderRadius: "10px", border: "1px solid #E2E8F0", padding: "16px", marginBottom: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" },
    sectionLabel: { fontSize: "10.5px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: "#94A3B8", marginBottom: "12px" },
    addRow: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" },

    searchWrap: {
      display: "flex", alignItems: "center", gap: "10px",
      background: "#FFF", borderRadius: "10px", border: "1px solid #E2E8F0",
      padding: "12px 16px", marginBottom: "16px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
    },
    searchIcon: { fontSize: "15px", color: "#94A3B8", flexShrink: 0 },
    searchInput: {
      flex: 1, border: "none", outline: "none", fontSize: "14px",
      color: "#1C2B4A", background: "transparent", fontFamily: "'Segoe UI', sans-serif",
    },
    searchClear: {
      fontSize: "12px", color: "#94A3B8", background: "none",
      border: "none", cursor: "pointer", padding: "2px 6px",
      borderRadius: "4px", fontFamily: "'Segoe UI', sans-serif",
    },
    searchCount: { fontSize: "11px", color: "#94A3B8", fontFamily: "monospace", whiteSpace: "nowrap" },

    input: {
      flex: 1, minWidth: "100px", height: "40px", border: "1.5px solid #CBD5E1",
      borderRadius: "8px", padding: "0 12px", fontSize: "13.5px", color: "#1C2B4A",
      background: "#F8FAFC", outline: "none", fontFamily: "'Segoe UI', sans-serif",
    },
    btnAdd: {
      height: "40px", padding: "0 18px", background: "#3B82F6", color: "#FFF",
      border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 600,
      cursor: "pointer", whiteSpace: "nowrap", fontFamily: "'Segoe UI', sans-serif",
      boxShadow: "0 2px 6px rgba(59,130,246,0.35)",
    },

    tableCard: { background: "#FFF", borderRadius: "10px", border: "1px solid #E2E8F0", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" },
    tableHead: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: "1px solid #F1F5F9" },
    tableCount: { fontSize: "12px", color: "#94A3B8", fontFamily: "monospace" },
    scrollWrap: { overflowX: "auto", WebkitOverflowScrolling: "touch" },
    table: { width: "100%", borderCollapse: "collapse", minWidth: "380px" },
    th: { fontSize: "10.5px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.6px", color: "#94A3B8", padding: "10px 14px", background: "#F8FAFC", borderBottom: "1px solid #E8EDF3", textAlign: "center", whiteSpace: "nowrap" },
    thLeft: { fontSize: "10.5px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.6px", color: "#94A3B8", padding: "10px 14px", background: "#F8FAFC", borderBottom: "1px solid #E8EDF3", textAlign: "left", whiteSpace: "nowrap" },
    td: { padding: "12px 14px", fontSize: "13px", color: "#334155", textAlign: "center", borderBottom: "1px solid #F1F5F9" },
    tdLeft: { padding: "12px 14px", fontSize: "13px", color: "#334155", textAlign: "left", borderBottom: "1px solid #F1F5F9" },

    link: { color: "#2563EB", fontWeight: 500, textDecoration: "none", fontSize: "13.5px" },
    monoGreen: { fontFamily: "monospace", fontSize: "13px", color: "#16A34A", fontWeight: 500 },
    monoSlate: { fontFamily: "monospace", fontSize: "13px", color: "#475569", fontWeight: 500 },
    monoFaded: { fontFamily: "monospace", fontSize: "13px", color: "#CBD5E1", fontWeight: 400 },
    badgeRed:   { display: "inline-block", padding: "3px 10px", borderRadius: "20px", background: "#FEE2E2", color: "#B91C1C", fontSize: "12px", fontFamily: "monospace", fontWeight: 500 },
    badgeGreen: { display: "inline-block", padding: "3px 10px", borderRadius: "20px", background: "#DCFCE7", color: "#15803D", fontSize: "12px", fontFamily: "monospace", fontWeight: 500 },
    badgeGray:  { display: "inline-block", padding: "3px 10px", borderRadius: "20px", background: "#F1F5F9", color: "#94A3B8", fontSize: "12px", fontFamily: "monospace", fontWeight: 500 },

    divider: { padding: "6px 14px", background: "#F8FAFC", borderBottom: "1px solid #F1F5F9" },
    dividerText: { fontSize: "10px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.7px", color: "#CBD5E1" },

    empty: { textAlign: "center", padding: "44px 20px" },
    emptyIcon: { fontSize: "28px", marginBottom: "8px" },
    emptyTitle: { fontSize: "13.5px", fontWeight: 500, color: "#94A3B8" },
    emptySub: { fontSize: "12px", marginTop: "4px", color: "#CBD5E1" },
  };

  const activeCustomers = sorted.filter(c => calculateTotals(c.transactions).balance !== 0);
  const zeroCustomers   = sorted.filter(c => calculateTotals(c.transactions).balance === 0);

  return (
    <div style={s.shell}>
      {/* Navbar */}
      <header style={s.navbar}>
        <div style={s.brandWrap}>
          <div style={s.brandDot}>🧾</div>
          <span style={s.brandName}>Shop Ledger</span>
        </div>
        <span style={s.navMeta}>{customers.length} customers</span>
      </header>

      <main style={s.main}>

        {/* Summary Cards */}
        <div style={s.summaryGrid}>
          <div style={s.card}>
            <div style={s.cardLabel}>Total Purchased</div>
            <div style={s.cardValDefault}>₹{grandPurchased.toLocaleString()}</div>
          </div>
          <div style={s.card}>
            <div style={s.cardLabel}>Total Paid</div>
            <div style={s.cardValGreen}>₹{grandPaid.toLocaleString()}</div>
          </div>
          <div style={s.card}>
            <div style={s.cardLabel}>Outstanding</div>
            <div style={grandBalance > 0 ? s.cardValRed : s.cardValGreen}>
              ₹{grandBalance.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Add Customer */}
        <div style={s.addCard}>
          <div style={s.sectionLabel}>Add New Customer</div>
          <div style={s.addRow}>
            <input
              style={s.input} type="text" placeholder="Customer name"
              value={name} onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCustomer()}
            />
            <input
              style={s.input} type="number" placeholder="First purchase (optional)"
              value={amount} onChange={(e) => setAmount(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCustomer()}
            />
            <button style={s.btnAdd} onClick={addCustomer}>+ Add</button>
          </div>
        </div>

        {/* Search Bar */}
        <div style={s.searchWrap}>
          <span style={s.searchIcon}>🔍</span>
          <input
            style={s.searchInput}
            type="text"
            placeholder="Search customer by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button style={s.searchClear} onClick={() => setSearch("")}>✕ Clear</button>
          )}
          {search && (
            <span style={s.searchCount}>{sorted.length} found</span>
          )}
        </div>

        {/* Table */}
        <div style={s.tableCard}>
          <div style={s.tableHead}>
            <span style={{ ...s.sectionLabel, marginBottom: 0 }}>Customer Accounts</span>
            <span style={s.tableCount}>{sorted.length} records</span>
          </div>

          {sorted.length === 0 ? (
            <div style={s.empty}>
              <div style={s.emptyIcon}>{search ? "🔎" : "🧾"}</div>
              <div style={s.emptyTitle}>{search ? `No customer named "${search}"` : "No customers yet"}</div>
              <div style={s.emptySub}>{search ? "Try a different name" : "Add your first customer above"}</div>
            </div>
          ) : (
            <div style={s.scrollWrap}>
              <table style={s.table}>
                <thead>
                  <tr>
                    <th style={s.thLeft}>Customer</th>
                    <th style={s.th}>Purchased</th>
                    <th style={s.th}>Paid</th>
                    <th style={s.th}>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Active (non-zero) customers */}
                  {activeCustomers.map((customer) => {
                    const totals = calculateTotals(customer.transactions);
                    return (
                      <tr
                        key={customer._id}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#F7F9FC"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                      >
                        <td style={s.tdLeft}>
                          <Link to={`/customer/${customer._id}`} style={s.link}>{customer.name}</Link>
                        </td>
                        <td style={s.td}><span style={s.monoSlate}>₹{totals.purchased.toLocaleString()}</span></td>
                        <td style={s.td}><span style={s.monoGreen}>₹{totals.paid.toLocaleString()}</span></td>
                        <td style={s.td}>
                          <span style={totals.balance > 0 ? s.badgeRed : s.badgeGreen}>
                            ₹{totals.balance.toLocaleString()}
                          </span>
                        </td>
                      </tr>
                    );
                  })}

                  {/* Divider between active and zero */}
                  {activeCustomers.length > 0 && zeroCustomers.length > 0 && (
                    <tr>
                      <td colSpan={4} style={s.divider}>
                        <span style={s.dividerText}>✓ Cleared — No Balance Due</span>
                      </td>
                    </tr>
                  )}

                  {/* Zero balance customers */}
                  {zeroCustomers.map((customer) => {
                    const totals = calculateTotals(customer.transactions);
                    return (
                      <tr
                        key={customer._id}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#F7F9FC"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                      >
                        <td style={s.tdLeft}>
                          <Link to={`/customer/${customer._id}`} style={{ ...s.link, color: "#94A3B8" }}>{customer.name}</Link>
                        </td>
                        <td style={s.td}><span style={s.monoFaded}>₹{totals.purchased.toLocaleString()}</span></td>
                        <td style={s.td}><span style={s.monoFaded}>₹{totals.paid.toLocaleString()}</span></td>
                        <td style={s.td}><span style={s.badgeGray}>₹0</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </main>
    </div>
  );
}

export default Dashboard;