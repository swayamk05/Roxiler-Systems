import {
  Button,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import { getStoresRequest, submitRatingRequest, updateRatingRequest } from "../../api/stores";
import EmptyState from "../common/EmptyState";
import { notify } from "../../utils/toast";

const initialQuery = { page: 1, pageSize: 10, sortBy: "name", sortOrder: "asc", search: "" };

const StoreListingSection = () => {
  const [query, setQuery] = useState(initialQuery);
  const [data, setData] = useState({ items: [] });
  const [ratingMap, setRatingMap] = useState({});

  const loadStores = async () => {
    const response = await getStoresRequest(query);
    const items = response.data.data.items;
    setData(response.data.data);
    setRatingMap(
      items.reduce((acc, item) => {
        acc[item.id] = item.mySubmittedRating || 1;
        return acc;
      }, {})
    );
  };

  useEffect(() => {
    loadStores();
  }, [query]);

  const handleSubmit = async (store) => {
    try {
      const rating = Number(ratingMap[store.id]);
      if (store.myRatingId) {
        await updateRatingRequest(store.myRatingId, { rating });
        notify("Rating updated");
      } else {
        await submitRatingRequest({ storeId: store.id, rating });
        notify("Rating submitted");
      }
      loadStores();
    } catch (error) {
      notify(error.response?.data?.message || "Failed to save rating");
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
        <TextField
          label="Search by name or address"
          value={query.search}
          onChange={(e) => setQuery({ ...query, search: e.target.value, page: 1 })}
        />
        <TextField select label="Sort By" value={query.sortBy} onChange={(e) => setQuery({ ...query, sortBy: e.target.value })}>
          <MenuItem value="name">Name</MenuItem>
          <MenuItem value="createdAt">Created At</MenuItem>
        </TextField>
        <TextField select label="Order" value={query.sortOrder} onChange={(e) => setQuery({ ...query, sortOrder: e.target.value })}>
          <MenuItem value="asc">Ascending</MenuItem>
          <MenuItem value="desc">Descending</MenuItem>
        </TextField>
      </Stack>

      {data.items.length ? (
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Store Name</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Overall Rating</TableCell>
              <TableCell>My Submitted Rating</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.items.map((store) => (
              <TableRow key={store.id}>
                <TableCell>{store.name}</TableCell>
                <TableCell>{store.address}</TableCell>
                <TableCell>{store.overallRating ?? "N/A"}</TableCell>
                <TableCell>
                  <TextField
                    select
                    size="small"
                    value={ratingMap[store.id] || 1}
                    onChange={(e) => setRatingMap({ ...ratingMap, [store.id]: e.target.value })}
                  >
                    {[1, 2, 3, 4, 5].map((value) => (
                      <MenuItem key={value} value={value}>
                        {value}
                      </MenuItem>
                    ))}
                  </TextField>
                </TableCell>
                <TableCell>
                  <Button variant="contained" onClick={() => handleSubmit(store)}>
                    {store.myRatingId ? "Update Rating" : "Submit Rating"}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <EmptyState title="No stores found" />
      )}

      <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
        <Button disabled={query.page === 1} onClick={() => setQuery({ ...query, page: query.page - 1 })}>
          Previous
        </Button>
        <Typography sx={{ alignSelf: "center" }}>
          Page {data.pagination?.page || 1} of {data.pagination?.totalPages || 1}
        </Typography>
        <Button
          disabled={(data.pagination?.page || 1) >= (data.pagination?.totalPages || 1)}
          onClick={() => setQuery({ ...query, page: query.page + 1 })}
        >
          Next
        </Button>
      </Stack>
    </Paper>
  );
};

export default StoreListingSection;
