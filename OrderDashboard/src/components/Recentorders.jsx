
import {
  Avatar,
  Box,
  Chip,
  IconButton,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from "@mui/material";

import { Eye, Trash2 } from "lucide-react";

export const STATUS_COLORS = {
  Completed: "#718D63",
  Processing: "#D69B45",
  Pending: "#8299B6",
  Cancelled: "#B65C4C"
};

export function StatusBadge({ value }) {
  return (
    <Chip
      label={value}
      size="small"
      sx={{
        backgroundColor: `${STATUS_COLORS[value]}20`,
        color: STATUS_COLORS[value],
        fontWeight: 700,
        borderRadius: "8px"
      }}
    />
  );
}

function RecentOrders({
  orders,
  onView,
  onDelete,
  onCustomerClick
}) {
  const money = value =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(value);

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            {[
              "Order ID",
              "Customer",
              "Product",
              "Date",
              "Amount",
              "Status",
              "Actions"
            ].map(item => (
              <TableCell key={item}>{item}</TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {orders.map(order => (
            <TableRow key={order.id} hover>

              <TableCell>
                <b>{order.id}</b>
              </TableCell>

              <TableCell>
                <Box
                  className="customer-cell"
                  onClick={() => onCustomerClick(order)}
                  sx={{ cursor: "pointer" }}
                >
                  <Avatar className="customer-avatar">
                    {order.avatar || order.customer.slice(0, 2)}
                  </Avatar>

                  <Box>
                    <div className="customer-name">
                      {order.customer}
                    </div>
                    <small>{order.email}</small>
                  </Box>
                </Box>
              </TableCell>

              <TableCell>{order.product}</TableCell>

              <TableCell>{order.date}</TableCell>

              <TableCell>
                <b>{money(order.amount)}</b>
              </TableCell>

              <TableCell>
                <StatusBadge value={order.status} />
              </TableCell>

              <TableCell>
                <Tooltip title="View order">
                  <IconButton onClick={() => onView(order)}>
                    <Eye size={17} />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Delete order">
                  <IconButton
                    color="error"
                    onClick={() => onDelete(order.id)}
                  >
                    <Trash2 size={17} />
                  </IconButton>
                </Tooltip>
              </TableCell>

            </TableRow>
          ))}

          {orders.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} align="center">
                No orders found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default RecentOrders;
