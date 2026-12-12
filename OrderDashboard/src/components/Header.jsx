
import { Avatar, IconButton, Tooltip } from "@mui/material";

import {
  Bell,
  CalendarDays,
  Menu
} from "lucide-react";

function Header({ page, orders, setMobileOpen }) {
  const today = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });

  const showNotifications = () => {
    const pending = orders.filter(
      order => order.status === "Pending"
    ).length;

    alert(`You have ${pending} pending orders.`);
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <IconButton
          className="mobile-menu"
          onClick={() => setMobileOpen(true)}
        >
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
          {today}
        </span>

        <Tooltip title="Notifications">
          <IconButton onClick={showNotifications}>
            <Bell size={20} />
          </IconButton>
        </Tooltip>

        <Avatar className="admin-avatar">AN</Avatar>
      </div>
    </header>
  );
}

export default Header;
