
"use client";

import { useMemo, useState } from "react";

import {
  Box,
  Container,
  Typography,
  CircularProgress,
  Alert,
  Drawer,
  Button,
  Divider,
  IconButton,
  Snackbar,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";

import SiteHeader from "@/components/site-header";
import ProductGrid from "@/components/product-grid";
import { useProducts } from "@/hooks/use-products";
import { PriceSort, Product } from "@/types/product.types";
import ProductFilters from "@/components/product-filters";

type CartItem = {
  product: Product;
  quantity: number;
};

export function HomeView() {
  const { products, loading, error, refetch } = useProducts();

  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<PriceSort>("default");

  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [notification, setNotification] = useState(false);

  // Get unique product categories

  const categories = useMemo(
    () =>
      [...new Set(products.map((item) => item.category))].sort(),
    [products]
  );

  // Filter and sort products

  const filteredProducts = useMemo(() => {
    const result = products.filter(
      (product) =>
        category === "All" || product.category === category
    );

    switch (sort) {
      case "low-to-high":
        result.sort((a, b) => a.price - b.price);
        break;

      case "high-to-low":
        result.sort((a, b) => b.price - a.price);
        break;
    }

    return result;
  }, [products, category, sort]);

  // Total number of cart items

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate cart total

  const cartTotal = cart.reduce(
    (total, item) =>
      total + item.product.price * item.quantity,
    0
  );

  // Add product to cart

  const handleAddToCart = (product: Product) => {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return previousCart.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...previousCart,
        {
          product,
          quantity: 1,
        },
      ];
    });

    setNotification(true);
  };

  // Remove product from cart

  const handleRemoveFromCart = (productId: number) => {
    setCart((previousCart) =>
      previousCart.filter(
        (item) => item.product.id !== productId
      )
    );
  };

  // Increase product quantity

  const handleIncreaseQuantity = (productId: number) => {
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // Decrease product quantity

  const handleDecreaseQuantity = (productId: number) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.product.id === productId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#fafafa",
      }}
    >
      {/* Site Header */}

      <SiteHeader
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
      />

      <Container
        maxWidth="xl"
        sx={{
          py: {
            xs: 4,
            md: 6,
          },
        }}
      >
        {/* Collection Header */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 3,
            mb: 4,
            alignItems: {
              xs: "stretch",
              md: "flex-end",
            },
            flexDirection: {
              xs: "column",
              md: "row",
            },
          }}
        >
          <Box>
            <Typography
              sx={{
                color: "text.secondary",
                mt: 1,
              }}
            >
              Showing {filteredProducts.length} products
            </Typography>
          </Box>

          {/* Product Filters */}

          <ProductFilters
            categories={categories}
            category={category}
            sort={sort}
            onCategoryChange={setCategory}
            onSortChange={setSort}
          />
        </Box>

        {/* Loading State */}

        {loading && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              py: 10,
            }}
          >
            <CircularProgress color="secondary" />
          </Box>
        )}

        {/* Error State */}

        {error && !loading && (
          <Alert
            severity="error"
            action={
              <Button
                color="inherit"
                onClick={refetch}
              >
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        {/* Product Grid */}

        {!loading && !error && (
          <ProductGrid
            products={filteredProducts}
            onAddToCart={handleAddToCart}
          />
        )}
      </Container>

      {/* Shopping Cart Drawer */}

      <Drawer
        anchor="right"
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      >
        <Box
          sx={{
            width: {
              xs: "100vw",
              sm: 380,
            },
            maxWidth: "100vw",
            p: 3,
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Cart Header */}

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
              }}
            >
              Shopping Cart ({cartCount})
            </Typography>

            <IconButton
              onClick={() => setCartOpen(false)}
              aria-label="Close cart"
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider />

          {/* Cart Items Container */}

          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
            }}
          >
            {cart.length === 0 ? (
              <Typography
                sx={{
                  textAlign: "center",
                  color: "text.secondary",
                  py: 6,
                }}
              >
                Your cart is empty.
              </Typography>
            ) : (
              cart.map((item) => (
                <Box
                  key={item.product.id}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    py: 2,
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {/* Product Image */}

                  <Box
                    component="img"
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    sx={{
                      width: 65,
                      height: 65,
                      objectFit: "contain",
                      flexShrink: 0,
                    }}
                  />

                  {/* Product Details */}

                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.product.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "text.secondary",
                        mt: 0.5,
                      }}
                    >
                      ${item.product.price.toFixed(2)}
                    </Typography>

                    {/* Quantity Controls */}

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mt: 1,
                      }}
                    >
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleDecreaseQuantity(item.product.id)
                        }
                        sx={{
                          border: "1px solid #ddd",
                          width: 28,
                          height: 28,
                        }}
                      >
                        -
                      </IconButton>

                      <Typography
                        sx={{
                          fontWeight: 700,
                          minWidth: 20,
                          textAlign: "center",
                        }}
                      >
                        {item.quantity}
                      </Typography>

                      <IconButton
                        size="small"
                        onClick={() =>
                          handleIncreaseQuantity(item.product.id)
                        }
                        sx={{
                          border: "1px solid #ddd",
                          width: 28,
                          height: 28,
                        }}
                      >
                        +
                      </IconButton>
                    </Box>

                    {/* Remove Product */}

                    <Button
                      size="small"
                      color="error"
                      onClick={() =>
                        handleRemoveFromCart(item.product.id)
                      }
                      sx={{
                        px: 0,
                        mt: 0.5,
                        minWidth: 0,
                      }}
                    >
                      Remove
                    </Button>
                  </Box>

                  {/* Item Subtotal */}

                  <Typography
                    sx={{
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                    }}
                  >
                    $
                    {(
                      item.product.price * item.quantity
                    ).toFixed(2)}
                  </Typography>
                </Box>
              ))
            )}
          </Box>

          {/* Cart Footer */}

          {cart.length > 0 && (
            <Box
              sx={{
                pt: 2,
              }}
            >
              <Divider
                sx={{
                  mb: 2,
                }}
              />

              {/* Total Items */}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 1,
                }}
              >
                <Typography
                  sx={{
                    color: "text.secondary",
                  }}
                >
                  Total Items
                </Typography>

                <Typography
                  sx={{
                    fontWeight: 700,
                  }}
                >
                  {cartCount}
                </Typography>
              </Box>

              {/* Cart Total */}

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 3,
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 800,
                  }}
                >
                  Total
                </Typography>

                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 800,
                  }}
                >
                  ${cartTotal.toFixed(2)}
                </Typography>
              </Box>

              {/* Continue Shopping */}

              <Button
                fullWidth
                variant="contained"
                onClick={() => setCartOpen(false)}
                sx={{
                  bgcolor: "#171717",
                  py: 1.5,
                  "&:hover": {
                    bgcolor: "#333",
                  },
                }}
              >
                Continue Shopping
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>

      {/* Add To Cart Notification */}

      <Snackbar
        open={notification}
        autoHideDuration={2000}
        onClose={() => setNotification(false)}
        message="Product added to cart!"
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      />
    </Box>
  );
}

export default HomeView;
