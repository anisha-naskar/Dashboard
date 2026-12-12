
import {
  Avatar,
  Button,
  Card,
  CardContent
} from "@mui/material";

import { ArrowUpRight } from "lucide-react";

function CustomerPage({ customers, search, onCustomerClick }) {
  const money = value =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(value);

  const filteredCustomers = customers.filter(customer =>
    `${customer.name} ${customer.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <Card className="panel">
      <CardContent>
        <div className="panel-heading">
          <div>
            <h3>Customer Directory</h3>
            <p>Individual customer records and purchase history</p>
          </div>
        </div>

        <div className="customer-grid">
          {filteredCustomers.map(customer => (
            <Card
              key={customer.email}
              className="customer-card"
              onClick={() => onCustomerClick(customer)}
            >
              <CardContent>
                <Avatar className="profile-avatar">
                  {customer.avatar}
                </Avatar>

                <h3>{customer.name}</h3>
                <p>{customer.email}</p>

                <div className="customer-stats">
                  <span>{customer.orders} Orders</span>
                  <b>{money(customer.spent)}</b>
                </div>

                <Button
                  fullWidth
                  className="profile-btn"
                  endIcon={<ArrowUpRight size={16} />}
                >
                  View Profile
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCustomers.length === 0 && (
          <p>No customers found.</p>
        )}
      </CardContent>
    </Card>
  );
}

export default CustomerPage;
