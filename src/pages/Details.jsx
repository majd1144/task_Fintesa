import { useParams, useNavigate } from "react-router-dom";
import transactions from "../data/transactions";
function Details() {
    const { id } = useParams();
    const navigate = useNavigate();
    const transaction = transactions.find((t) => t.id.toString() === id);

  if (!transaction) {
    return (
      <div className="container py-5 text-center">
        <h4>Transaction not found</h4>
        <button className="btn btn-secondary mt-3" onClick={() => navigate("/")}>
          Back to Dashboard
        </button>
      </div>
    );
  }
  return (
  <div className="container py-4">
      <h3 className="mb-4">Transaction Details</h3>
      <ul className="list-group">
        <li className="list-group-item"><strong>ID:</strong> {transaction.id}</li>
        <li className="list-group-item"><strong>Customer:</strong> {transaction.customerName}</li>
        <li className="list-group-item"><strong>Amount:</strong> {transaction.amount} {transaction.currency}</li>
        <li className="list-group-item"><strong>Date:</strong> {transaction.date}</li>
        <li className="list-group-item"><strong>Status:</strong> {transaction.status}</li>
        <li className="list-group-item"><strong>Description:</strong> {transaction.description}</li>
      </ul>
      <button className="btn btn-primary mt-4" onClick={() => navigate("/")}>
        Back to Dashboard
      </button>
    </div>  )
}

export default Details