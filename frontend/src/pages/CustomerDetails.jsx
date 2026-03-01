/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState , useRef} from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";
import SlipBill from "../components/SlipBill";
import { useReactToPrint } from "react-to-print";

function CustomerDetails() {
   const componentRef = useRef(null);
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("purchase");
  const [editId, setEditId] = useState(null);
  const [editAmount, setEditAmount] = useState("");
  const [editType, setEditType] = useState("purchase");

 const handlePrint = useReactToPrint({
  contentRef: componentRef,
});

  const loadCustomer = async () => {
    const res = await API.get(`/customers/${id}`);
    setCustomer(res.data);
  };

  useEffect(() => { loadCustomer(); }, [id]);

  const addTransaction = async () => {
    if (!amount || Number(amount) <= 0) { alert("Enter valid amount"); return; }
    await API.post(`/customers/${id}/transactions`, { type, amount: Number(amount) });
    setAmount("");
    loadCustomer();
  };

  const deleteTransaction = async (transactionId) => {
    if (!window.confirm("Delete this transaction?")) return;
    await API.delete(`/customers/${id}/transactions/${transactionId}`);
    loadCustomer();
  };

  const updateTransaction = async (transactionId) => {
    if (!editAmount || Number(editAmount) <= 0) { alert("Enter valid amount"); return; }
    await API.put(`/customers/${id}/transactions/${transactionId}`, {
      amount: Number(editAmount), type: editType,
    });
    setEditId(null);
    loadCustomer();
  };

  const calculateRunningBalance = (transactions) => {
    let balance = 0;
    const sorted = [...transactions].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    return sorted.map((t) => {
      if (t.type === "purchase") balance += t.amount;
      else balance -= t.amount;
      return { ...t, balance };
    });
  };

  if (!customer) return (
    <div style={{ minHeight: "100vh", background: "#F0F2F5", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', sans-serif", fontSize: "14px", color: "#94A3B8" }}>
      Loading...
    </div>
  );

  const transactions = calculateRunningBalance(customer.transactions);
  const reversed = [...transactions].reverse();
  const totalPurchased = transactions.reduce((s, t) => t.type === "purchase" ? s + t.amount : s, 0);
  const totalPaid = transactions.reduce((s, t) => t.type === "payment" ? s + t.amount : s, 0);
  const finalBalance = totalPurchased - totalPaid;

  const s = {
    shell: { minHeight: "100vh", background: "#F0F2F5", fontFamily: "'Segoe UI', sans-serif" },

    navbar: {
      background: "#1C2B4A", padding: "0 16px", height: "54px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 10, boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    },
    brandWrap: { display: "flex", alignItems: "center", gap: "10px" },
    brandDot: { width: "28px", height: "28px", background: "#3B82F6", borderRadius: "7px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" },
    brandName: { fontSize: "15px", fontWeight: 700, color: "#FFF", letterSpacing: "0.3px" },
    backLink: { fontSize: "13px", color: "#93C5FD", textDecoration: "none", fontWeight: 500 },

    main: { maxWidth: "860px", margin: "0 auto", padding: "20px 12px" },

    summaryGrid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "10px", marginBottom: "16px" },
    card: { background: "#FFF", borderRadius: "10px", border: "1px solid #E2E8F0", padding: "14px 14px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" },
    cardLabel: { fontSize: "10px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.7px", color: "#94A3B8", marginBottom: "5px" },
    cardValDefault: { fontSize: "17px", fontWeight: 700, color: "#1C2B4A", fontFamily: "monospace" },
    cardValGreen:   { fontSize: "17px", fontWeight: 700, color: "#16A34A", fontFamily: "monospace" },
    cardValRed:     { fontSize: "17px", fontWeight: 700, color: "#DC2626", fontFamily: "monospace" },

    addCard: { background: "#FFF", borderRadius: "10px", border: "1px solid #E2E8F0", padding: "16px", marginBottom: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.06)" },
    sectionLabel: { fontSize: "10.5px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", color: "#94A3B8", marginBottom: "12px" },
    addRow: { display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" },

    select: {
      height: "40px", border: "1.5px solid #CBD5E1", borderRadius: "8px",
      padding: "0 10px", fontSize: "13.5px", color: "#1C2B4A",
      background: "#F8FAFC", outline: "none", fontFamily: "'Segoe UI', sans-serif",
      minWidth: "110px",
    },
    input: {
      flex: 1, minWidth: "100px", height: "40px", border: "1.5px solid #CBD5E1",
      borderRadius: "8px", padding: "0 12px", fontSize: "13.5px", color: "#1C2B4A",
      background: "#F8FAFC", outline: "none", fontFamily: "'Segoe UI', sans-serif",
    },
    inputSm: {
      width: "90px", height: "34px", border: "1.5px solid #CBD5E1",
      borderRadius: "6px", padding: "0 8px", fontSize: "12.5px", color: "#1C2B4A",
      background: "#F8FAFC", outline: "none", fontFamily: "'Segoe UI', sans-serif",
    },
    selectSm: {
      height: "34px", border: "1.5px solid #CBD5E1", borderRadius: "6px",
      padding: "0 6px", fontSize: "12.5px", color: "#1C2B4A",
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
    table: { width: "100%", borderCollapse: "collapse", minWidth: "560px" },
    th: { fontSize: "10.5px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.6px", color: "#94A3B8", padding: "10px 12px", background: "#F8FAFC", borderBottom: "1px solid #E8EDF3", textAlign: "center", whiteSpace: "nowrap" },
    td: { padding: "11px 12px", fontSize: "13px", color: "#334155", textAlign: "center", borderBottom: "1px solid #F1F5F9" },

    monoRed:   { fontFamily: "monospace", fontSize: "13px", color: "#DC2626", fontWeight: 500 },
    monoGreen: { fontFamily: "monospace", fontSize: "13px", color: "#16A34A", fontWeight: 500 },
    monoBold:  { fontFamily: "monospace", fontSize: "13px", color: "#1C2B4A", fontWeight: 700 },
    monoGray:  { fontFamily: "monospace", fontSize: "12px", color: "#94A3B8" },

    badgeRed:   { display: "inline-block", padding: "3px 9px", borderRadius: "20px", background: "#FEE2E2", color: "#B91C1C", fontSize: "11.5px", fontFamily: "monospace", fontWeight: 500 },
    badgeGreen: { display: "inline-block", padding: "3px 9px", borderRadius: "20px", background: "#DCFCE7", color: "#15803D", fontSize: "11.5px", fontFamily: "monospace", fontWeight: 500 },

    btnEdit:   { fontSize: "12px", color: "#2563EB", background: "none", border: "none", cursor: "pointer", fontWeight: 500, padding: "2px 6px" },
    btnDel:    { fontSize: "12px", color: "#DC2626", background: "none", border: "none", cursor: "pointer", fontWeight: 500, padding: "2px 6px" },
    btnSave:   { fontSize: "12px", color: "#16A34A", background: "none", border: "none", cursor: "pointer", fontWeight: 600, padding: "2px 6px" },
    btnCancel: { fontSize: "12px", color: "#64748B", background: "none", border: "none", cursor: "pointer", fontWeight: 500, padding: "2px 6px" },

    emptyState: { textAlign: "center", padding: "44px 20px", color: "#CBD5E1" },
    emptyIcon: { fontSize: "30px", marginBottom: "10px" },
    emptyTitle: { fontSize: "13.5px", fontWeight: 500, color: "#94A3B8" },
    emptySub: { fontSize: "12px", marginTop: "4px" },
  };

  return (
    <div style={s.shell}>
      {/* Navbar */}
      <header style={s.navbar}>
        <div style={s.brandWrap}>
          <div style={s.brandDot}>🧾</div>
          <span style={s.brandName}>{customer.name}</span>
        </div>
        <Link to="/" style={s.backLink}>← Back</Link>
      </header>

      <main style={s.main}>

        {/* Summary Cards */}
        <div style={s.summaryGrid}>
          <div style={s.card}>
            <div style={s.cardLabel}>Purchased</div>
            <div style={s.cardValDefault}>₹{totalPurchased.toLocaleString()}</div>
          </div>
          <div style={s.card}>
            <div style={s.cardLabel}>Paid</div>
            <div style={s.cardValGreen}>₹{totalPaid.toLocaleString()}</div>
          </div>
          <div style={s.card}>
            <div style={s.cardLabel}>Balance</div>
            <div style={finalBalance > 0 ? s.cardValRed : s.cardValGreen}>
              ₹{finalBalance.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Add Transaction */}
        <div style={s.addCard}>
          <div style={s.sectionLabel}>Add Transaction</div>
          <div style={s.addRow}>
            <select style={s.select} value={type} onChange={(e) => setType(e.target.value)}>
              <option value="purchase">Purchase</option>
              <option value="payment">Payment</option>
            </select>
            <input
              style={s.input}
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTransaction()}
            />
            <button style={s.btnAdd} onClick={addTransaction}>+ Add</button>
          </div>
        </div>

        {/* Transaction Table */}
        <div style={s.tableCard}>
          <div style={s.tableHead}>
            <span style={{ ...s.sectionLabel, marginBottom: 0 }}>Transactions</span>
            <span style={s.tableCount}>{reversed.length} entries</span>
          </div>

          {reversed.length === 0 ? (
            <div style={s.emptyState}>
              <div style={s.emptyIcon}>📋</div>
              <div style={s.emptyTitle}>No transactions yet</div>
              <div style={s.emptySub}>Add a purchase or payment above</div>
            </div>
          ) : (
            <div style={s.scrollWrap}>
              <table style={s.table}>
                <thead>
                  <tr>
                    <th style={s.th}>#</th>
                    <th style={s.th}>Amount</th>
                    <th style={s.th}>Paid</th>
                    <th style={s.th}>Balance</th>
                    <th style={s.th}>Date</th>
                    <th style={s.th}>Time</th>
                    <th style={s.th}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {reversed.map((t, index) => {
                    const date = new Date(t.createdAt);
                    return (
                      <tr
                        key={t._id}
                        onMouseEnter={(e) => e.currentTarget.style.background = "#F7F9FC"}
                        onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                      >
                        <td style={s.td}>
                          <span style={s.monoGray}>{index + 1}</span>
                        </td>

                        <td style={s.td}>
                          {t.type === "purchase"
                            ? <span style={s.monoRed}>₹{t.amount.toLocaleString()}</span>
                            : <span style={s.monoGray}>—</span>}
                        </td>

                        <td style={s.td}>
                          {t.type === "payment"
                            ? <span style={s.monoGreen}>₹{t.amount.toLocaleString()}</span>
                            : <span style={s.monoGray}>—</span>}
                        </td>

                        <td style={s.td}>
                          <span style={t.balance > 0 ? s.badgeRed : s.badgeGreen}>
                            ₹{t.balance.toLocaleString()}
                          </span>
                        </td>

                        <td style={s.td}>
                          <span style={s.monoGray}>{date.toLocaleDateString()}</span>
                        </td>

                        <td style={s.td}>
                          <span style={s.monoGray}>{date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                        </td>

                        <td style={s.td}>
                          {editId === t._id ? (
                            <div style={{ display: "flex", gap: "4px", alignItems: "center", justifyContent: "center", flexWrap: "wrap" }}>
                              <input
                                style={s.inputSm}
                                type="number"
                                value={editAmount}
                                onChange={(e) => setEditAmount(e.target.value)}
                              />
                              <select style={s.selectSm} value={editType} onChange={(e) => setEditType(e.target.value)}>
                                <option value="purchase">Purchase</option>
                                <option value="payment">Payment</option>
                              </select>
                              <button style={s.btnSave} onClick={() => updateTransaction(t._id)}>Save</button>
                              <button style={s.btnCancel} onClick={() => setEditId(null)}>Cancel</button>
                            </div>
                          ) : (
                            <div style={{ display: "flex", gap: "2px", justifyContent: "center" }}>
                              <button style={s.btnEdit} onClick={() => { setEditId(t._id); setEditAmount(t.amount); setEditType(t.type); }}>Edit</button>
                              <span style={{ color: "#E2E8F0" }}>|</span>
                              <button style={s.btnDel} onClick={() => deleteTransaction(t._id)}>Delete</button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                
                </tbody>

              </table>
            </div>
          )}
        </div>
        {/* ✅ Print button goes HERE (after tableCard) */}
        <div style={{ marginTop: "16px" }}>
          <button onClick={handlePrint}>
            🧾 Print Slip
          </button>
        </div>

        {/* ✅ Hidden SlipBill also HERE */}
        <div style={{ display: "none" }}>
          <SlipBill ref={componentRef} customer={customer} />
        </div>
      </main>
    </div>
  );
}

export default CustomerDetails;