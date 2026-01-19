import axios from "axios";

// Base URL
export const SheetAPI = axios.create({
  baseURL:
    "https://api.sheety.co/162f493f4e3d1d0bfa8954bc380cf62b/movieReviewApp",
});
