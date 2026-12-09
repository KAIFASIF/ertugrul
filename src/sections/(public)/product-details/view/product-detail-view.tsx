import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Box,
  Container,
  Typography,
  Button,
  Chip,
  Divider,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

import { getProductById } from "@/services/product.service";

interface ProductDetailViewProps {
  params: Promise<{
    id: string;
  }>;
}


export default async function ProductDetailView({
  params,
}: ProductDetailViewProps) {

  const { id } = await params;

  let product;

  try {
    product = await getProductById(id);
  } catch {
    notFound();
  }

  const productImages =
    product.images?.length
      ? product.images
      : [product.thumbnail];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#fafafa",
        py: {
          xs: 3,
          md: 6,
        },
      }}
    >
      <Container maxWidth="lg">

        {/* Back Button */}

        {/* <Button
          component={Link}
          href="/"
          startIcon={<ArrowBackIcon />}
          sx={{
            color: "#171717",
            mb: 4,
            textTransform: "none",
          }}
        >
          Back to Collection
        </Button> */}

     <Link
  href="/"
  style={{
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "32px",
    color: "#171717",
    textDecoration: "none",
    fontSize: "0.875rem",
    fontWeight: 500,
  }}
>
  <ArrowBackIcon fontSize="small" />
  Back to Collection
</Link>

        {/* Product Details */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: {
              xs: 4,
              md: 6,
            },
            bgcolor: "#ffffff",
            p: {
              xs: 2,
              md: 4,
            },
            borderRadius: 3,
          }}
        >

          {/* Product Image Gallery */}

          <Box>
            <Box
              component="img"
              src={productImages[0]}
              alt={product.title}
              sx={{
                width: "100%",
                height: {
                  xs: 320,
                  md: 480,
                },
                objectFit: "contain",
                bgcolor: "#fafafa",
                borderRadius: 2,
              }}
            />

            {/* Additional Images */}

            {productImages.length > 1 && (
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  mt: 2,
                  flexWrap: "wrap",
                }}
              >
                {productImages.slice(1, 5).map((image, index) => (
                  <Box
                    key={index}
                    component="img"
                    src={image}
                    alt={`${product.title} ${index + 2}`}
                    sx={{
                      width: 75,
                      height: 75,
                      objectFit: "contain",
                      bgcolor: "#fafafa",
                      borderRadius: 2,
                      border: "1px solid #eee",
                    }}
                  />
                ))}
              </Box>
            )}
          </Box>

          {/* Product Information */}

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Chip
              label={product.category}
              size="small"
              sx={{
                alignSelf: "flex-start",
                bgcolor: "#fff0e6",
                color: "#0c6b63",
                textTransform: "capitalize",
              }}
            />

            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
              }}
            >
              {product.title}
            </Typography>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                color: "#0c6b63",
              }}
            >
              ${product.price.toFixed(2)}
            </Typography>

            <Divider />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
              }}
            >
              Product Description
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: 1.8,
              }}
            >
              {product.description}
            </Typography>

            <Divider />

            <Typography
              variant="body2"
              sx={{
                color: "text.secondary",
              }}
            >
              Category: {product.category}
            </Typography>

            {product.brand && (
              <Typography
                variant="body2"
                sx={{
                  color: "text.secondary",
                }}
              >
                Brand: {product.brand}
              </Typography>
            )}

            {/* Add To Cart */}

            <Button
              fullWidth
              variant="contained"
              startIcon={<ShoppingBagOutlinedIcon />}
              sx={{
                mt: 2,
                py: 1.5,
                bgcolor: "#0c6b63",
                "&:hover": {
                  bgcolor: "#333",
                },
                textTransform: "none",
                fontWeight: 700,
              }}
            >
              Add to Cart
            </Button>

          </Box>
        </Box>
      </Container>
    </Box>
  );
}
    
