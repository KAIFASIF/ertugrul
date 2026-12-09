
"use client";

import {
  AppBar,
  Toolbar,
  Box,
  Badge,
  IconButton,
  Container,
} from "@mui/material";

import Image from "next/image";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

interface SiteHeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function SiteHeader({
  cartCount,
  onCartClick,
}: SiteHeaderProps) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "#0c6b63",
        borderBottom: "1px solid #333",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 72 }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/logo/ertugrul-Logo.png"
              alt="Ertugrul Clothing Showroom"
              width={180}
              height={65}
              priority
              style={{
                objectFit: "contain",
                width: "180px",
                height: "65px",
              }}
            />
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <IconButton
            onClick={onCartClick}
            aria-label="Open shopping cart"
            sx={{ color: "white" }}
          >
            <Badge badgeContent={cartCount} color="secondary">
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
