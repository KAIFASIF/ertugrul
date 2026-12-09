"use client";

import { Box, FormControl, InputLabel, Select, MenuItem } from "@mui/material";

import type { PriceSort } from "../types/product.types";

interface ProductFiltersProps {
  categories: string[];
  category: string;
  sort: PriceSort;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: PriceSort) => void;
}

export default function ProductFilters({
  categories,
  category,
  sort,
  onCategoryChange,
  onSortChange,
}: ProductFiltersProps) {
  return (
    <Box
      sx={{
        width: {
          xs: "100%",
          md: "auto",
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
        },
      }}
    >
      <FormControl size="small" sx={{ flex: 1, minWidth: 150 }}>
        <InputLabel>Category</InputLabel>

        <Select
          value={category}
          label="Category"
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <MenuItem value="All">All Categories</MenuItem>

          {categories.map((item) => (
            <MenuItem key={item} value={item}>
              {item
                .split("-")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ")}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ flex: 1, minWidth: 150 }}>
        <InputLabel>Sort by Price</InputLabel>

        <Select
          value={sort}
          label="Sort by Price"
          onChange={(event) => onSortChange(event.target.value as PriceSort)}
        >
          <MenuItem value="default">Default</MenuItem>
          <MenuItem value="low-to-high">Low to High</MenuItem>
          <MenuItem value="high-to-low">High to Low</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
