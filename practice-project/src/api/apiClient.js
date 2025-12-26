import axiosInstance from "./axiosInstance";

export const apiRequest = async (method, url, data = null, params = null) => {
  try {
    const response = await axiosInstance({
      method,
      url,
      data,
      params,
    });
    console.log(response , 'newRes')   //here console data coming data:{token: 'eqdjowy2uhu wdh....}
    return response?.data || {};
  } catch (error) {
    const message =
      error.response?.data?.error || error.response?.message || error?.message;
    return message;
    // throw new Error(message);
  }
};
