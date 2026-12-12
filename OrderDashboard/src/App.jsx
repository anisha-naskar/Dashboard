
import { useEffect, useMemo, useState } from "react";
import {
  Box, Button, Card, CardContent, Chip, Dialog,
  DialogTitle, DialogContent, DialogActions,
  Avatar, TextField, MenuItem, IconButton,
  Table, TableBody, TableCell, TableHead,
  TableRow, TableContainer, InputAdornment,
  Tooltip
} from "@mui/material";

import {
  LayoutDashboard, ShoppingBag, Users,
  ChartNoAxesCombined, Settings, Search,
  Bell, Plus, Trash2, Eye, TrendingUp,
  IndianRupee, Package, UserRound,
  X, Menu, ArrowUpRight, CalendarDays
} from "lucide-react";

import {
  ResponsiveContainer, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip,
  PieChart, Pie, Cell, Legend
} from "recharts";

import { initialOrders, initialSales } from "./data/initialData";
import "./App.css";

const COLORS = {
  Completed: "#718D63",
  Processing: "#D69B45",
  Pending: "#8299B6",
  Cancelled: "#B65C4C"
};

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

function App() {
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("orderData")) || initialOrders;
    } catch {
      return initialOrders;
    }
  });

  const [page, setPage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selected, setSelected] = useState(null);
  const [dialog, setDialog] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [form, setForm] = useState({
    customer: "",
    email: "",
    product: "",
    category: "Electronics",
    amount: "",
    quantity: 1,
    status: "Pending",
    date: new Date().toISOString().slice(0, 10)
  });

  useEffect(() => {
    localStorage.setItem("orderData", JSON.stringify(orders));
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchSearch =
        `${o.id} ${o.customer} ${o.product} ${o.email}`
          .toLowerCase().includes(search.toLowerCase());

      const matchCategory =
        category === "All" || o.category === category;

      const matchStatus =
        status === "All" || o.status === status;

      const matchStart = !startDate || o.date >= startDate;
      const matchEnd = !endDate || o.date <= endDate;

      return matchSearch && matchCategory &&
        matchStatus && matchStart && matchEnd;
    });
  }, [orders, search, category, status, startDate, endDate]);

  const totalRevenue = filteredOrders
    .filter(o => o.status === "Completed")
    .reduce((sum, o) => sum + Number(o.amount), 0);

  const totalSales = filteredOrders
    .reduce((sum, o) => sum + Number(o.quantity), 0);

  const totalOrders = filteredOrders.length;

  const totalCustomers = new Set(
    filteredOrders.map(o => o.email.toLowerCase())
  ).size;

  const statusData = ["Completed", "Processing", "Pending", "Cancelled"]
    .map(name => ({
      name,
      value: filteredOrders.filter(o => o.status === name).length
    }));

  const customers = useMemo(() => {
    const map = new Map();

    orders.forEach(o => {
      const key = o.email.toLowerCase();

      if (!map.has(key)) {
        map.set(key, {
          name: o.customer,
          email: o.email,
          avatar: o.avatar || o.customer.slice(0, 2).toUpperCase(),
          orders: 0,
          spent: 0,
          products: []
        });
      }

      const customer = map.get(key);
      customer.orders += 1;
      customer.spent += Number(o.amount);
      customer.products.push(o.product);
    });

    return [...map.values()];
  }, [orders]);

  const openOrder = (order) => {
    setSelected(order);
    setDialog("order");
  };

  const addOrder = () => {
    if (!form.customer.trim() || !form.email.trim() ||
        !form.product.trim() || !form.amount ||
        Number(form.amount) <= 0) {
      alert("Please fill all required fields with valid values.");
      return;
    }

    const newOrder = {
      ...form,
      id: `ORD-${Date.now().toString().slice(-7)}`,
      amount: Number(form.amount),
      quantity: Number(form.quantity),
      avatar: form.customer.slice(0, 2).toUpperCase(),
      payment: form.status === "Completed" ? "Paid" : "Unpaid"
    };

    setOrders(prev => [newOrder, ...prev]);
    setDialog("");
    setForm({
      customer: "",
      email: "",
      product: "",
      category: "Electronics",
      amount: "",
      quantity: 1,
      status: "Pending",
      date: new Date().toISOString().slice(0, 10)
    });
  };

  const deleteOrder = (id) => {
    if (window.confirm("Delete this order permanently?")) {
      setOrders(prev => prev.filter(o => o.id !== id));
      setDialog("");
    }
  };

  const changeStatus = (id, newStatus) => {
    setOrders(prev => prev.map(o =>
      o.id === id
        ? {
            ...o,
            status: newStatus,
            payment: newStatus === "Completed"
              ? "Paid" : o.payment
          }
        : o
    ));

    setSelected(prev => prev
      ? { ...prev, status: newStatus }
      : null
    );
  };

  const stats = [
    {
      title: "Total Revenue",
      value: money(totalRevenue),
      icon: IndianRupee,
      color: "#A85E3E",
      bg: "#F8E8DC",
      note: "Completed orders"
    },
    {
      title: "Total Sales",
      value: totalSales.toLocaleString("en-IN"),
      icon: TrendingUp,
      color: "#748B61",
      bg: "#E9F0E3",
      note: "Units sold"
    },
    {
      title: "Total Orders",
      value: totalOrders,
      icon: Package,
      color: "#C18B3F",
      bg: "#F8EEDC",
      note: "Filtered orders"
    },
    {
      title: "Customers",
      value: totalCustomers,
      icon: Users,
      color: "#71869D",
      bg: "#E9EEF4",
      note: "Unique customers"
    }
  ];

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setStatus("All");
    setStartDate("");
    setEndDate("");
  };

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Orders", icon: ShoppingBag },
    { name: "Customers", icon: Users },
    { name: "Analytics", icon: ChartNoAxesCombined }
  ];

  const Status = ({ value }) => (
    <Chip
      label={value}
      size="small"
      sx={{
        backgroundColor: `${COLORS[value]}20`,
        color: COLORS[value],
        fontWeight: 700,
        borderRadius: "8px"
      }}
    />
  );

  const FilterBar = () => (
    <div className="filter-bar">
      <TextField
        size="small"
        placeholder="Search orders or customers..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="search-field"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search size={17} />
            </InputAdornment>
          )
        }}
      />

      <TextField
        select size="small" label="Category"
        value={category}
        onChange={e => setCategory(e.target.value)}
        className="filter-field"
      >
        {["All", "Electronics", "Fashion", "Beauty", "Furniture", "Home"]
          .map(x => <MenuItem key={x} value={x}>{x}</MenuItem>)}
      </TextField>

      <TextField
        select size="small" label="Status"
        value={status}
        onChange={e => setStatus(e.target.value)}
        className="filter-field"
      >
        {["All", "Completed", "Processing", "Pending", "Cancelled"]
          .map(x => <MenuItem key={x} value={x}>{x}</MenuItem>)}
      </TextField>

      <TextField
        type="date" size="small" label="From"
        InputLabelProps={{ shrink: true }}
        value={startDate}
        onChange={e => setStartDate(e.target.value)}
        className="date-field"
      />

      <TextField
        type="date" size="small" label="To"
        InputLabelProps={{ shrink: true }}
        value={endDate}
        onChange={e => setEndDate(e.target.value)}
        className="date-field"
      />

      <Button onClick={resetFilters} className="reset-btn">
        Reset
      </Button>
    </div>
  );

  const OrdersTable = ({ data }) => (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            {["Order ID", "Customer", "Product", "Date",
              "Amount", "Status", "Actions"].map(x =>
              <TableCell key={x}>{x}</TableCell>
            )}
          </TableRow>
        </TableHead>

        <TableBody>
          {data.map(o => (
            <TableRow key={o.id} hover>
              <TableCell>
                <b>{o.id}</b>
              </TableCell>

              
<TableCell>
  <Box
    className="customer-cell"
    sx={{ cursor: "pointer" }}
    onClick={() => {
      const customer = customers.find(
        c => c.email.toLowerCase() === o.email.toLowerCase()
      );

      if (customer) {
        setSelected(customer);
        setDialog("customer");
      }
    }}
  >
    <Avatar className="customer-avatar">
      {o.avatar || o.customer.slice(0, 2)}
    </Avatar>
    <Box>
      <div className="customer-name">{o.customer}</div>
      <small>{o.email}</small>
    </Box>
  </Box>
</TableCell>


              <TableCell>{o.product}</TableCell>
              <TableCell>{o.date}</TableCell>
              <TableCell><b>{money(o.amount)}</b></TableCell>
              <TableCell><Status value={o.status} /></TableCell>

              <TableCell>
                <Tooltip title="View order">
                  <IconButton onClick={() => openOrder(o)}>
                    <Eye size={17} />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Delete order">
                  <IconButton
                    onClick={() => deleteOrder(o.id)}
                    color="error"
                  >
                    <Trash2 size={17} />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}

          {data.length === 0 && (
            <TableRow>
              <TableCell colSpan={7} align="center">
                No orders found. Try changing your filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );

  const Charts = () => {
    const visibleSales = initialSales;

    return (
      <div className="charts-grid">
        <Card className="panel chart-panel">
          <CardContent>
            <div className="panel-heading">
              <div>
                <h3>Revenue & Sales Trend</h3>
                <p>Monthly performance overview</p>
              </div>
              <span className="chart-label">Yearly</span>
            </div>

            <div className="chart-area">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={visibleSales}>
                  <CartesianGrid strokeDasharray="4 4" vertical={false}
                    stroke="#EAE7DF" />
                  <XAxis dataKey="month" axisLine={false}
                    tickLine={false} />
                  <YAxis yAxisId="left" axisLine={false}
                    tickLine={false} />
                  <YAxis yAxisId="right" orientation="right"
                    axisLine={false} tickLine={false} />
                  <ChartTooltip
                    formatter={(value, name) => [
                      name === "Revenue" ? money(value) : value,
                      name
                    ]}
                  />
                  <Line yAxisId="left" type="monotone"
                    dataKey="revenue" name="Revenue"
                    stroke="#A85E3E" strokeWidth={3}
                    dot={{ r: 3 }} activeDot={{ r: 7 }} />
                  <Line yAxisId="right" type="monotone"
                    dataKey="sales" name="Sales"
                    stroke="#748B61" strokeWidth={3}
                    dot={{ r: 3 }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-legend">
              <span><i className="legend-dot revenue-dot" /> Revenue</span>
              <span><i className="legend-dot sales-dot" /> Sales</span>
            </div>
          </CardContent>
        </Card>

        <Card className="panel chart-panel">
          <CardContent>
            <div className="panel-heading">
              <div>
                <h3>Order Status</h3>
                <p>Distribution of orders</p>
              </div>
            </div>

            <div className="pie-area">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData.filter(x => x.value > 0)}
                    dataKey="value"
                    nameKey="name"
                    cx="50%" cy="50%"
                    innerRadius={65}
                    outerRadius={100}
                    paddingAngle={4}
                    onClick={(entry) => {
                      setStatus(entry.name);
                      setPage("Orders");
                    }}
                    cursor="pointer"
                  >
                    {statusData.filter(x => x.value > 0).map(entry => (
                      <Cell key={entry.name} fill={COLORS[entry.name]} />
                    ))}
                  </Pie>
                  <ChartTooltip />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const CustomerPage = () => (
    <Card className="panel">
      <CardContent>
        <div className="panel-heading">
          <div>
            <h3>Customer Directory</h3>
            <p>Individual customer records and purchase history</p>
          </div>
        </div>

        <div className="customer-grid">
          {customers.filter(c =>
            `${c.name} ${c.email}`.toLowerCase()
              .includes(search.toLowerCase())
          ).map(c => (
            <Card
              key={c.email}
              className="customer-card"
              onClick={() => {
                setSelected(c);
                setDialog("customer");
              }}
            >
              <CardContent>
                <Avatar className="profile-avatar">{c.avatar}</Avatar>
                <h3>{c.name}</h3>
                <p>{c.email}</p>
                <div className="customer-stats">
                  <span>{c.orders} Orders</span>
                  <b>{money(c.spent)}</b>
                </div>
                <Button fullWidth className="profile-btn">
                  View Profile <ArrowUpRight size={16} />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="app-layout">

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><ShoppingBag size={22} /></div>
          <div>
            <h2>TrackFlow</h2>
            <span>MANAGEMENT SYSTEM</span>
          </div>
          <IconButton className="mobile-close"
            onClick={() => setMobileOpen(false)}>
            <X />
          </IconButton>
        </div>

        <p className="nav-caption">WORKSPACE</p>

        {navItems.map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              className={`nav-item ${page === item.name ? "active" : ""}`}
              onClick={() => {
                setPage(item.name);
                setMobileOpen(false);
              }}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <div className="note-icon">✦</div>
            <b>Growing beautifully!</b>
            <p>Keep track of your business progress.</p>
          </div>

          <button className="nav-item"
            onClick={() => alert("Settings are not configured in this demo.")}>
            <Settings size={19} /> Settings
          </button>

          <div className="user-profile">
            <Avatar>AN</Avatar>
            <div>
              <b>Admin User</b>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <IconButton className="mobile-menu"
              onClick={() => setMobileOpen(true)}>
              <Menu />
            </IconButton>
            <div>
              <h2>{page}</h2>
              <p>Welcome back! Here's your business overview.</p>
            </div>
          </div>

          <div className="topbar-actions">
            <span className="today-label">
              <CalendarDays size={16} />
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit", month: "short", year: "numeric"
              })}
            </span>
            <Tooltip title="Notifications">
              <IconButton onClick={() =>
                alert(`${orders.filter(o => o.status === "Pending").length} pending orders`)
              }>
                <Bell size={20} />
              </IconButton>
            </Tooltip>
            <Avatar className="admin-avatar">AN</Avatar>
          </div>
        </header>

        <section className="page-body">
          <FilterBar />

          {page === "Dashboard" && (
            <>
              <div className="welcome-banner">
                <div>
                  <span>BUSINESS OVERVIEW</span>
                  <h2>Manage your orders with clarity.</h2>
                  <p>Every order tells a story. Keep yours moving forward.</p>
                </div>
                <div className="banner-decoration">✦</div>
              </div>

              <div className="stats-grid">
                {stats.map(s => {
                  const Icon = s.icon;
                  return (
                    <Card className="stat-card" key={s.title}>
                      <CardContent>
                        <div className="stat-top">
                          <span>{s.title}</span>
                          <div className="stat-icon"
                            style={{ background: s.bg, color: s.color }}>
                            <Icon size={21} />
                          </div>
                        </div>
                        <h2>{s.value}</h2>
                        <p>{s.note}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              <Charts />

              <Card className="panel recent-panel">
                <CardContent>
                  <div className="panel-heading">
                    <div>
                      <h3>Recent Orders</h3>
                      <p>Latest transactions from your store</p>
                    </div>
                    <Button className="view-all"
                      onClick={() => setPage("Orders")}>
                      View All <ArrowUpRight size={16} />
                    </Button>
                  </div>
                  <OrdersTable data={filteredOrders.slice(0, 5)} />
                </CardContent>
              </Card>
            </>
          )}

          {page === "Orders" && (
            <Card className="panel recent-panel">
              <CardContent>
                <div className="panel-heading">
                  <div>
                    <h3>All Orders</h3>
                    <p>{filteredOrders.length} matching orders</p>
                  </div>
                  <Button className="add-btn"
                    onClick={() => setDialog("add")}>
                    <Plus size={17} /> Add Order
                  </Button>
                </div>
                <OrdersTable data={filteredOrders} />
              </CardContent>
            </Card>
          )}

          {page === "Customers" && <CustomerPage />}

          {page === "Analytics" && (
            <>
              <div className="stats-grid">
                {stats.map(s => {
                  const Icon = s.icon;
                  return (
                    <Card className="stat-card" key={s.title}>
                      <CardContent>
                        <div className="stat-top">
                          <span>{s.title}</span>
                          <div className="stat-icon"
                            style={{ background: s.bg, color: s.color }}>
                            <Icon size={21} />
                          </div>
                        </div>
                        <h2>{s.value}</h2>
                        <p>{s.note}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              <Charts />
              <Card className="panel">
                <CardContent>
                  <h3>Order Status Breakdown</h3>
                  <div className="status-breakdown">
                    {statusData.map(s => (
                      <div key={s.name}
                        onClick={() => {
                          setStatus(s.name);
                          setPage("Orders");
                        }}>
                        <Status value={s.name} />
                        <b>{s.value}</b>
                        <span>orders</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </section>
      </main>

      {/* ADD ORDER DIALOG */}
      <Dialog open={dialog === "add"}
        onClose={() => setDialog("")} fullWidth maxWidth="sm">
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
                type={key === "amount" || key === "quantity" ? "number" : "text"}
                fullWidth
                value={form[key]}
                onChange={e => setForm({ ...form, [key]: e.target.value })}
              />
            ))}

            <TextField select label="Category" fullWidth
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}>
              {["Electronics", "Fashion", "Beauty", "Furniture", "Home"]
                .map(x => <MenuItem key={x} value={x}>{x}</MenuItem>)}
            </TextField>

            <TextField select label="Status" fullWidth
              value={form.status}
              onChange={e => setForm({ ...form, status: e.target.value })}>
              {Object.keys(COLORS).map(x =>
                <MenuItem key={x} value={x}>{x}</MenuItem>
              )}
            </TextField>

            <TextField label="Order Date" type="date"
              InputLabelProps={{ shrink: true }} fullWidth
              value={form.date}
              onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialog("")}>Cancel</Button>
          <Button variant="contained" onClick={addOrder}>Save Order</Button>
        </DialogActions>
      </Dialog>

      {/* ORDER DETAILS */}
      <Dialog open={dialog === "order"}
        onClose={() => setDialog("")} fullWidth maxWidth="sm">
        {selected && (
          <>
            <DialogTitle>Order Details — {selected.id}</DialogTitle>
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
                <p><b>Status:</b> <Status value={selected.status} /></p>
              </div>

              <TextField select fullWidth label="Update Order Status"
                sx={{ mt: 2 }}
                value={selected.status}
                onChange={e => changeStatus(selected.id, e.target.value)}>
                {Object.keys(COLORS).map(x =>
                  <MenuItem key={x} value={x}>{x}</MenuItem>
                )}
              </TextField>
            </DialogContent>
            <DialogActions>
              <Button color="error"
                onClick={() => deleteOrder(selected.id)}>
                Delete
              </Button>
              <Button onClick={() => setDialog("")}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* CUSTOMER PROFILE */}
      <Dialog open={dialog === "customer"}
        onClose={() => setDialog("")} fullWidth maxWidth="sm">
        {selected && (
          <>
            <DialogTitle>Customer Profile</DialogTitle>
            <DialogContent>
              <div className="customer-profile-detail">
                <Avatar className="profile-avatar large-avatar">
                  {selected.avatar}
                </Avatar>
                <h2>{selected.name}</h2>
                <p>{selected.email}</p>
                <div className="profile-numbers">
                  <div><b>{selected.orders}</b><span>Total Orders</span></div>
                  <div><b>{money(selected.spent)}</b><span>Total Spent</span></div>
                </div>
                <h4>Purchase History</h4>
                {orders.filter(o =>
                  o.email.toLowerCase() === selected.email.toLowerCase()
                ).map(o => (
                  <div className="purchase-item" key={o.id}
                    onClick={() => openOrder(o)}>
                    <div><b>{o.product}</b><small>{o.id} · {o.date}</small></div>
                    <div>{money(o.amount)}<br /><Status value={o.status} /></div>
                  </div>
                ))}
              </div>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setDialog("")}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

    </div>
  );
}

export default App;
