
import {
  Button,
  TextField,
  MenuItem,
  InputAdornment
} from "@mui/material";

import { Search } from "lucide-react";

function Filters({
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  resetFilters
}) {
  return (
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
        select
        size="small"
        label="Category"
        value={category}
        onChange={e => setCategory(e.target.value)}
        className="filter-field"
      >
        {[
          "All",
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
        size="small"
        label="Status"
        value={status}
        onChange={e => setStatus(e.target.value)}
        className="filter-field"
      >
        {[
          "All",
          "Completed",
          "Processing",
          "Pending",
          "Cancelled"
        ].map(item => (
          <MenuItem key={item} value={item}>
            {item}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        type="date"
        size="small"
        label="From"
        InputLabelProps={{ shrink: true }}
        value={startDate}
        onChange={e => setStartDate(e.target.value)}
        className="date-field"
      />

      <TextField
        type="date"
        size="small"
        label="To"
        InputLabelProps={{ shrink: true }}
        value={endDate}
        onChange={e => setEndDate(e.target.value)}
        className="date-field"
      />

      <Button
        onClick={resetFilters}
        className="reset-btn"
      >
        Reset
      </Button>

    </div>
  );
}

export default Filters;
