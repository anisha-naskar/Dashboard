
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem
} from "@mui/material";

import { StatusBadge, STATUS_COLORS } from "./RecentOrders";

const emptyForm = {
  customer: "",
  email: "",
  product: "",
  category: "Electronics",
  amount: "",
  quantity: 1,
  status: "Pending",
  date: new Date().toISOString().slice(0, 10)
};

function OrderDialog({
  dialog,
  selected,
  form,
  setForm,
  onClose,
  onAdd,
  onDelete,
  onStatusChange
}) {
  const isAdding = dialog === "add";
  const isViewing = dialog === "order";

  const money = value =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(value);

  return (
    <>
      {/* ADD ORDER */}
      <Dialog
        open={isAdding}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Add New Order</DialogTitle>

        <DialogContent>
          <div className="dialog-grid">
            {[
              ["Customer Name", "customer"],
              ["Email Address", "email"],
              ["Product Name", "product"],
              ["Amount (₹)", "amount"],
              ["Quantity", "quantity"]
            ].map(([label, key]) => (
              <TextField
                key={key}
                label={label}
                fullWidth
                type={
                  key === "amount" || key === "quantity"
                    ? "number"
                    : "text"
                }
                value={form[key]}
                onChange={e =>
                  setForm({ ...form, [key]: e.target.value })
                }
              />
            ))}

            <TextField
              select
              label="Category"
              fullWidth
              value={form.category}
              onChange={e =>
                setForm({ ...form, category: e.target.value })
              }
            >
              {[
                "Electronics",
                "Fashion",
                "Beauty",
                "Furniture",
                "Home"
              ].map(item => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Status"
              fullWidth
              value={form.status}
              onChange={e =>
                setForm({ ...form, status: e.target.value })
              }
            >
              {Object.keys(STATUS_COLORS).map(item => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Order Date"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              value={form.date}
              onChange={e =>
                setForm({ ...form, date: e.target.value })
              }
            />
          </div>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={onAdd}>
            Save Order
          </Button>
        </DialogActions>
      </Dialog>

      {/* ORDER DETAILS */}
      <Dialog
        open={isViewing && Boolean(selected)}
        onClose={onClose}
        fullWidth
        maxWidth="sm"
      >
        {selected && (
          <>
            <DialogTitle>
              Order Details — {selected.id}
            </DialogTitle>

            <DialogContent>
              <div className="detail-list">
                <p><b>Customer:</b> {selected.customer}</p>
                <p><b>Email:</b> {selected.email}</p>
                <p><b>Product:</b> {selected.product}</p>
                <p><b>Category:</b> {selected.category}</p>
                <p><b>Quantity:</b> {selected.quantity}</p>
                <p><b>Amount:</b> {money(selected.amount)}</p>
                <p><b>Date:</b> {selected.date}</p>
                <p><b>Payment:</b> {selected.payment}</p>
                <p>
                  <b>Status:</b>
                  <StatusBadge value={selected.status} />
                </p>
              </div>

              <TextField
                select
                fullWidth
                label="Update Order Status"
                sx={{ mt: 2 }}
                value={selected.status}
                onChange={e =>
                  onStatusChange(selected.id, e.target.value)
                }
              >
                {Object.keys(STATUS_COLORS).map(item => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </TextField>
            </DialogContent>

            <DialogActions>
              <Button
                color="error"
                onClick={() => onDelete(selected.id)}
              >
                Delete Order
              </Button>

              <Button onClick={onClose}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
}

export default OrderDialog;
