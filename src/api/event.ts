import axios, { isAxiosError } from "axios";

export const addEvent = async (name: string) => {
  try {
    const response = await axios.post(
      `${import.meta.env.VITE_HTTP_URL}/event`,
      {
        name,
      },
      {
        headers: {
          Authorization: localStorage.getItem("Authorization"),
        },
      },
    );
    if (response.data.event) {
      return response.data;
    }
  } catch (error) {
    if (isAxiosError(error)) {
      return error.response?.data;
    }
  }
};

export const getEvents = async () => {
  try {
    const response = await axios.get(`${import.meta.env.VITE_HTTP_URL}/event`, {
      headers: {
        Authorization: localStorage.getItem("Authorization"),
      },
    });
    if (response.data.events) {
      return response.data;
    }
  } catch (error) {
    if (isAxiosError(error)) {
      return error.response?.data;
    }
  }
};

export const deleteEvent = async (event_id: string) => {
  try {
    const response = await axios.delete(
      `${import.meta.env.VITE_HTTP_URL}/event/${event_id}`,
      {
        headers: {
          Authorization: localStorage.getItem("Authorization"),
        },
      },
    );
    if (response.data.status) {
      return response.data;
    }
  } catch (error) {
    if (isAxiosError(error)) {
      return error.response?.data;
    }
  }
};
