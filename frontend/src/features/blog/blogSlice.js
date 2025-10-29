import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import blogService from "./blogService";

const initialState = {
  blogs: [],
  currentBlog: null,
  latestBlogs: null,
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: "",
};

// Retrieve all blogs
export const retrieveBlogs = createAsyncThunk(
  "blog/retrieveBlogs",
  async (limit, thunkAPI) => {
    try {
      return await blogService.retrieveBlogs(limit);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();

      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Retrieve the latest blogs
export const retrieveLatestBlogs = createAsyncThunk(
  "blog/retrieveLatestBlogs",
  async (_, thunkAPI) => {
    try {
      return await blogService.retrieveLatestBlogs();
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();

      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Retrieve a single blog
export const retrieveBlog = createAsyncThunk(
  "blog/retrieveBlog",
  async (id, thunkAPI) => {
    try {
      return await blogService.retrieveBlog(id);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();

      return thunkAPI.rejectWithValue(message);
    }
  }
);

// Create a blog
export const createBlog = createAsyncThunk(
  "blog/uploadBlog",
  async (blogData, thunkAPI) => {
    try {
      return await blogService.createBlog(blogData);
    } catch (error) {
      const message =
        (error.response &&
          error.response.data &&
          error.response.data.message) ||
        error.message ||
        error.toString();

      return thunkAPI.rejectWithValue(message);
    }
  }
);

export const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {
    blogReset: (state) => {
      state.currentBlog = null;
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(retrieveBlogs.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(retrieveBlogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.blogs = action.payload;
      })
      .addCase(retrieveBlogs.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(retrieveBlog.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(retrieveBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.currentBlog = action.payload;
      })
      .addCase(retrieveBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })

      .addCase(createBlog.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
      })
      .addCase(createBlog.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(retrieveLatestBlogs.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(retrieveLatestBlogs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.latestBlogs = action.payload;
      })
      .addCase(retrieveLatestBlogs.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export default blogSlice.reducer;
export const { blogReset } = blogSlice.actions;
