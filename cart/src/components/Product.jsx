import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { styled } from "@mui/material/styles";
import {
  Box,
  Paper,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Typography,
  Container
} from "@mui/material";
import { CartContext } from "../context/CartContext";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: "#111",
  padding: theme.spacing(2),
  height: "100%",
  borderRadius: 12
}));

const Product = () => {
  const [products, setProducts] = useState([]);
  const { cart, dispatch } = useContext(CartContext);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProducts(res.data));
  }, []);

  const getCartItem = (id) =>
    cart.find(item => item.id === id);

  return (
    <Box sx={{ background: "#000", minHeight: "100vh", pt: 10, pb: 4 }}>
      {/* pt:10 → avoids navbar overlap */}
      <Container maxWidth="xl">
        <Grid container spacing={3} columns={{ xs: 4, sm: 8, md: 12 }}>
          {products.map(product => {
            const cartItem = getCartItem(product.id);

            return (
              <Grid key={product.id} size={{ xs: 4, sm: 4, md: 3 }}>
                <Item>
                  <Card sx={{ background: "transparent", color: "#fff" }}>
                    <CardMedia
                      component="img"
                      height="160"
                      image={product.image}
                      sx={{ objectFit: "contain", background: "#fff", p: 1 }}
                    />

                    <CardContent>
                      <Typography fontWeight="bold" noWrap>
                        {product.title}
                      </Typography>

                      <Typography sx={{ color: "#4caf50" }}>
                        ₹{product.price}
                      </Typography>

                      {!cartItem ? (
                        <Button
                          fullWidth
                          variant="contained"
                          sx={{ mt: 2 }}
                          onClick={() =>
                            dispatch({ type: "ADD_ITEM", payload: product })
                          }
                        >
                          Add to Cart
                        </Button>
                      ) : (
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            mt: 2
                          }}
                        >
                          <Button
                            variant="outlined"
                            onClick={() =>
                              dispatch({
                                type: "DECREASE_QTY",
                                payload: product.id
                              })
                            }
                          >
                            −
                          </Button>

                          <Typography>{cartItem.qty}</Typography>

                          <Button
                            variant="outlined"
                            onClick={() =>
                              dispatch({
                                type: "INCREASE_QTY",
                                payload: product.id
                              })
                            }
                          >
                            +
                          </Button>
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </Item>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};

export default Product;
