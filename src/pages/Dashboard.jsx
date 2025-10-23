import  { useState } from "react";
import transactions from '../data/transactions';
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  const filteredTransactions = transactions.filter((t) => {
    const filterSearch =
      t.customerName.toLowerCase().includes(search.toLowerCase()) ||
      t.id.toLowerCase().includes(search.toLowerCase());
    const statusFilter =
      filter === "All" ? true : t.status.toLowerCase() === filter.toLowerCase();
    return filterSearch && statusFilter;
  });

  const getStatusColor = (s) => {
    switch (s) {
      case "Completed":
        return "text-success fw-bold";
      case "Pending":
        return "text-warning fw-bold";
      case "Failed":
        return "text-danger fw-bold";
      default:
        return "";
    }
  };
  return (
   <div className="container py-4">
      <h2 className="mb-4 text-center">Fintesa Transactions Dashboard</h2>

      {/* search && filter */}
      <div className="d-flex justify-content-between mb-3">
        <input
          type="text"
          className="form-control w-50"
          placeholder="search transactions by Customer Name or Transaction ID"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="form-select w-25"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Failed">Failed</option>
        </select>
      </div>

      {/* table of transactions */}
      <table className="table table-hover">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.map((t) => (
            <tr
              key={t.id}
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/transaction/${t.id}`)}
            >
              <td>{t.id}</td>
              <td>{t.customerName}</td>
              <td>
                {t.amount} {t.currency}
              </td>
              <td>{t.date}</td>
              <td className={getStatusColor(t.status)}>{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Dashboard