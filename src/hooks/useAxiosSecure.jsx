import React from 'react'

function useAxiosSecure() {

    const axiosSecure = axios.create({
        baseURL: 'http://localhost:5000/', // Replace with your API base URL
    });
  return axiosSecure;
}

export default useAxiosSecure