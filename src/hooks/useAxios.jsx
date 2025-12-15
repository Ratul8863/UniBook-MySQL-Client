import axios from 'axios';
import React from 'react'

function useAxios() {
  const axiosInstance = axios.create({
        baseURL: 'http://localhost:5000/', // Replace with your API base URL
    });
  return axiosInstance;
}

export default useAxios