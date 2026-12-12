
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  ChartNoAxesCombined,
  Settings,
  X
} from "lucide-react";

import { Avatar, IconButton } from "@mui/material";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Orders", icon: ShoppingBag },
  { name: "Customers", icon: Users },
  { name: "Analytics", icon: ChartNoAxesCombined }
];

function Sidebar({ page, setPage, mobileOpen, setMobileOpen }) {
  return (
    <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
      <div className="brand">
        <div className="brand-icon">
          <ShoppingBag size={22} />
        </div>

        <div>
          <h2>TrackFlow</h2>
          <span>MANAGEMENT SYSTEM</span>
        </div>

        <IconButton
          className="mobile-close"
          onClick={() => setMobileOpen(false)}
        >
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

        <button
          className="nav-item"
          onClick={() => alert("Settings are not configured yet.")}
        >
          <Settings size={19} />
          Settings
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
  );
}

export default Sidebar;
