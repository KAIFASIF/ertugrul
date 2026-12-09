
"use client";

import Link from "next/link";

import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
} from "@mui/material";

import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";

import type { Product } from "../types/product.types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        border: "1px solid #eeeeee",
        borderRadius: 3,
        overflow: "hidden",
        transition: "0.3s ease",

        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        },
      }}
    >
      {/* Product Image */}

      
{/* Product Image */}

<Box
  component={Link}
  href={`/product-detail/${product.id}`}
  sx={{
    display: "block",
    overflow: "hidden",
    height: 260,
    p: 1.5,
    bgcolor: "#ffffff",
    borderBottom: "1px solid #eeeeee",
  }}
>
  <Box
    sx={{
      width: "100%",
      height: "100%",
      overflow: "hidden",
      border: "1px solid #eeeeee",
      borderRadius: 2,
      bgcolor: "#fafafa",
    }}
  >
    <CardMedia
      component="img"
      image={product.thumbnail}
      alt={product.title}
      loading="lazy"
      sx={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
        p: 1,
        transition: "transform 0.5s ease",

        "&:hover": {
          transform: "scale(1.10)",
        },
      }}
    />
  </Box>
</Box>


      {/* <Box
        component={Link}
        href={`/product-detail/${product.id}`}
        sx={{
          display: "block",
          overflow: "hidden",
          height: 240,
          bgcolor: "#ffffff",
        }}
      >
        <CardMedia
          component="img"
          image={product.thumbnail}
          alt={product.title}
          loading="lazy"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.5s ease",

            "&:hover": {
              transform: "scale(1.12)",
            },
          }}
        />
      </Box> */}

      {/* Product Content */}

      <CardContent
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        <Chip
          label={product.category}
          size="small"
          sx={{
            alignSelf: "flex-start",
            textTransform: "capitalize",
            bgcolor: "#fff0e6",
            color: "#0c6b63",
          }}
        />

        {/* Product Title */}

        <Typography
          component={Link}
          href={`/products/${product.id}`}
          sx={{
            fontWeight: 700,
            color: "text.primary",
            textDecoration: "none",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",

            "&:hover": {
              color: "#0c6b63",
            },
          }}
        >
          {product.title}
        </Typography>

        {/* Description */}

        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: 40,
          }}
        >
          {product.description}
        </Typography>

        {/* Price */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: "auto",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
            }}
          >
            ${product.price.toFixed(2)}
          </Typography>
        </Box>

        {/* Add To Cart */}

        <Button
          fullWidth
          variant="contained"
          startIcon={<AddShoppingCartIcon />}
          onClick={() => onAddToCart(product)}
          sx={{
            mt: 1,
            py: 1,
            bgcolor: "#0c6b63",
            "&:hover": {
              bgcolor: "#333333",
            },
            textTransform: "none",
            fontWeight: 700,
          }}
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
}
