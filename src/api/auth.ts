import axios, { isAxiosError } from "axios";

export const signup = async (email: string, password: string) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_HTTP_URL}/register`,
      {
        email,
        password,
      },
    );
    return response.data;
  } catch (error) {
    if (isAxiosError(error)) {
      return error.response?.data;
    }
  }
};

export const login = async (email: string, password: string) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_HTTP_URL}/login`,
      {
        email,
        password,
      },
    );
    return response.data;
  } catch (error) {
    if (isAxiosError(error)) {
      return error.response?.data;
    }
  }
};
