// src/components/Navbar.jsx

import React, { useContext } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Badge,
  Box
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <AppBar position="fixed" sx={{ backgroundColor: "#3b3da0ff" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6">
          My Store
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Typography variant="body1">
            Total: ₹{totalPrice.toFixed(2)}
          </Typography>

          <Badge badgeContent={totalQty} color="error">
            <ShoppingCartIcon />
          </Badge>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
