import React, { useState } from "react";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Box,
  CircularProgress
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [blogPosts, setBlogPosts] = useState([
    {
      _id: "1",
      category: "Gaming",
      title: "Let's game",
      image: "https://imgs.search.brave.com/J2BD047NwQrXOdI2zpA5_ApdtqSwZXcnB9CWQJ0PQFg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFxUjNxc1NaTEwu/anBn"
    },
    {
      _id: "2",
      category: "Sports",
      title: "Football is the king",
      image: "https://imgs.search.brave.com/ELnDz06VQ8bVhXLB37Re0Gd0lZmIImSv02V2vmh_obU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTEz/OTA2NTk2OS9waG90/by9hbWVyaWNhbi1m/b290YmFsbC1tYXRj/aC53ZWJwP2E9MSZi/PTEmcz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/ZWo5T2VuSmhyejk1/ZVRreW5yWjNVOWVy/LW1nRkQwRHpLdjU1/MEhJYlZ2ST0"
    },
    {
      _id: "3",
      category: "Martial arts",
      title: "Let me smash it for you",
      image: "https://imgs.search.brave.com/7nDtQOrLWmE6JeFC9Q56LKOHISj2OSEiEZ4wsJfbxXs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE1/NTExMDM5NDEtY2Jl/MDk5MGI0Mzg2P2Zt/PWpwZyZxPTYwJnc9/MzAwMCZhdXRvPWZv/cm1hdCZmaXQ9Y3Jv/cCZpeGxpYj1yYi00/LjEuMCZpeGlkPU0z/d3hNakEzZkRCOE1I/eGpiMnhzWldOMGFX/OXVMWEJoWjJWOE1U/RjhNak01TURjMU0z/eDhaVzU4TUh4OGZI/eDg"
    }
  ]);

  // DELETE POST
  const deletePost = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this post?");
    if (!confirmDelete) return;

    try {
      setLoading(true);
      await axios.delete(`http://localhost:3001/delete/${id}`);
      setBlogPosts((prev) => prev.filter((post) => post._id !== id));
    } catch (error) {
      console.error("Error deleting post:", error.message);
      alert("Failed to delete post. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // UPDATE POST
  const updatePost = (post) => {
    navigate("/add", { state: post });
  };

  return (
    <Box sx={{ flexGrow: 1, backgroundColor: "#fff", minHeight: "100vh", pt: 5 }}>
      <Box sx={{ px: { xs: 2, md: 10 } }}>
        <Grid container spacing={3} justifyContent="center">
          {blogPosts.map((post) => (
            <Grid item key={post._id} xs={12} sm={6} md={4}>
              <Card
                sx={{
                  borderRadius: 2,
                  boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0px 6px 18px rgba(0,0,0,0.15)"
                  }
                }}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={post.image || "https://via.placeholder.com/400"}
                  alt={post.title}
                  sx={{ objectFit: "cover" }}
                />

                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="caption"
                    sx={{ color: "#9c27b0", display: "block", mb: 1 }}
                  >
                    {post.category}
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 600, color: "#333" }}
                  >
                    {post.title}
                  </Typography>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0, gap: 1 }}>
                  <Button
                    fullWidth
                    variant="outlined"
                    color="error"
                    onClick={() => deletePost(post._id)}
                    disabled={loading}
                  >
                    {loading ? <CircularProgress size={20} /> : "DELETE"}
                  </Button>

                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    onClick={() => updatePost(post)}
                  >
                    UPDATE
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default Home;