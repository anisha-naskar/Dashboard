
import { Card, CardContent } from "@mui/material";

function StatCard({ title, value, icon: Icon, color, bg, note }) {
  return (
    <Card className="stat-card">
      <CardContent>
        <div className="stat-top">
          <span>{title}</span>

          <div
            className="stat-icon"
            style={{
              background: bg,
              color: color
            }}
          >
            <Icon size={21} />
          </div>
        </div>

        <h2>{value}</h2>
        <p>{note}</p>
      </CardContent>
    </Card>
  );
}

export default StatCard;
