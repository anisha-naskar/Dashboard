
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Avatar
} from "@mui/material";

import { StatusBadge } from "./RecentOrders";

function CustomerProfileDialog({
  open,
  customer,
  orders,
  onClose,
  onOrderClick
}) {
  if (!customer) return null;

  const customerOrders = orders.filter(
    order =>
      order.email.toLowerCase() ===
      customer.email.toLowerCase()
  );

  const money = value =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(value);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>Customer Profile</DialogTitle>

      <DialogContent>
        <div className="customer-profile-detail">

          <Avatar className="profile-avatar large-avatar">
            {customer.avatar}
          </Avatar>

          <h2>{customer.name}</h2>
          <p>{customer.email}</p>

          <div className="profile-numbers">
            <div>
              <b>{customer.orders}</b>
              <span>Total Orders</span>
            </div>

            <div>
              <b>{money(customer.spent)}</b>
              <span>Total Spent</span>
            </div>
          </div>

          <h4>Purchase History</h4>

          {customerOrders.map(order => (
            <div
              className="purchase-item"
              key={order.id}
              onClick={() => onOrderClick(order)}
            >
              <div>
                <b>{order.product}</b>
                <small>{order.id} · {order.date}</small>
              </div>

              <div>
                <b>{money(order.amount)}</b>
                <StatusBadge value={order.status} />
              </div>
            </div>
          ))}

          {customerOrders.length === 0 && (
            <p>No purchase history available.</p>
          )}

        </div>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
}

export default CustomerProfileDialog;
