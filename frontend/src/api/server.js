import axios from "axios";

const localApi = axios.create({
  baseURL: "https://test3.posking.ca/api/",
  timeout: 10000,
});

export default localApi;
