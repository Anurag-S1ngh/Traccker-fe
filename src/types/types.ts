export type AttendanceStatus = "present" | "absent" | "canceled";

export interface Attendance {
  attendance_id: string | null;
  attendee_id: string | null;
  attendance_status: string | null;
  attendance_date: string | null;
}

export interface Subject {
  event_id: string;
  event_name: string;
  attendance: Attendance[];
  present_count: number;
  absent_count: number;
  canceled_count: number;
}
