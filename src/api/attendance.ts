import type { AttendanceStatus } from "@/types/types";
import axios, { isAxiosError } from "axios";

export const markAttendance = async (
  date: string,
  eventID: string,
  status: AttendanceStatus,
) => {
  try {
    const utcDate = new Date(date); // parse string into Date
    const dateIST = new Date(utcDate.getTime() + 5.5 * 60 * 60 * 1000);
    const response = await axios.post(
      `${import.meta.env.VITE_HTTP_URL}/attendance/${eventID}`,
      { date: dateIST, attended: status },
      {
        headers: {
          Authorization: localStorage.getItem("Authorization"),
        },
      },
    );
    if (response.data.attendance) {
      return response.data;
    }
  } catch (error) {
    if (isAxiosError(error)) {
      return error.response?.data;
    }
  }
};

export const removeAttendance = async (attendanceID: string) => {
  try {
    const response = await axios.delete(
      `${import.meta.env.VITE_HTTP_URL}/attendance/${attendanceID}`,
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
