"use client";

import { Box, Grid, Typography } from "@mui/material";

import ProductCard from "./product-card";
import type { Product } from "../types/product.types";

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

export default function ProductGrid({
  products,
  onAddToCart,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 8 }}>
        <Typography variant="h6">No products found</Typography>

        <Typography color="text.secondary">
          Try selecting another category.
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3} >
      {products.map((product) => (
        <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}  >
          <ProductCard product={product} onAddToCart={onAddToCart} />
        </Grid>
      ))}
    </Grid>
  );
}
