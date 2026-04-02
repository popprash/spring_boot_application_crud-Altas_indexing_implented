import {
  Alert,
  Box,
  Button,
  Card,
  Grid,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import SearchIcon from "@mui/icons-material/Search";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_BASE_URL = "http://localhost:8080";

const normalizePosts = (data) => {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.content)) {
    return data.content;
  }

  return data ? [data] : [];
};

const Feed = () => {
  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const trimmedQuery = query.trim();

    const loadPosts = async () => {
      const requestUrl = trimmedQuery
        ? `${API_BASE_URL}/posts/${encodeURIComponent(trimmedQuery)}`
        : `${API_BASE_URL}/allPosts`;

      try {
        setStatus("loading");
        setError("");

        const response = await axios.get(requestUrl, {
          signal: controller.signal,
        });

        setPosts(normalizePosts(response.data));
        setStatus("success");
      } catch (err) {
        if (err.code === "ERR_CANCELED") {
          return;
        }

        console.error("Feed request failed:", err);
        setPosts([]);
        setStatus("error");
        setError(
          trimmedQuery
            ? "Search request failed. Please verify the search endpoint and backend logs."
            : "Unable to load posts. Please verify that the backend is running on port 8080."
        );
      }
    };

    const timerId = window.setTimeout(loadPosts, trimmedQuery ? 350 : 0);

    return () => {
      window.clearTimeout(timerId);
      controller.abort();
    };
  }, [query]);

  return (
    <Grid container spacing={2} sx={{ margin: "2%" }}>
      <Grid item xs={12} md={12} lg={12}>
        <Button sx={{ margin: "1% 2%" }} variant="outlined">
          <Link to="/">Home</Link>
        </Button>
        <Box>
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            placeholder="Search by profile or skill..."
            sx={{ width: "75%", padding: "2% auto" }}
            fullWidth
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </Box>
      </Grid>

      {status === "loading" && (
        <Grid item xs={12}>
          <Typography variant="body1">
            {query.trim() ? "Searching posts..." : "Loading posts..."}
          </Typography>
        </Grid>
      )}

      {status === "error" && (
        <Grid item xs={12}>
          <Alert severity="error">{error}</Alert>
        </Grid>
      )}

      {status === "success" && posts.length === 0 && (
        <Grid item xs={12}>
          <Alert severity="info">
            {query.trim()
              ? `No jobs matched "${query.trim()}".`
              : "No posts are available right now."}
          </Alert>
        </Grid>
      )}

      {posts.map((post) => {
        const techs = Array.isArray(post.techs)
          ? post.techs
          : Array.isArray(post.skill)
          ? post.skill
          : [];

        const description = post.desc ?? post.description ?? "No description provided.";
        const experience = post.exp ?? post.experience ?? "0";

        return (
          <Grid key={post.id} item xs={12} md={6} lg={4}>
            <Card sx={{ padding: "3%", overflow: "hidden", width: "84%" }}>
              <Typography
                variant="h5"
                sx={{ fontSize: "2rem", fontWeight: "600" }}
              >
                {post.profile}
              </Typography>
              <Typography sx={{ color: "#585858", marginTop: "2%" }} variant="body1">
                Description: {description}
              </Typography>
              <br />
              <br />
              <Typography variant="h6">
                Years of Experience: {experience} years
              </Typography>

              <Typography gutterBottom variant="body1">
                Skills :
              </Typography>
              {techs.map((skill, index) => {
                return (
                  <Typography variant="body1" gutterBottom key={`${post.id}-${skill}-${index}`}>
                    {skill} .
                  </Typography>
                );
              })}
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default Feed;
