import { markAttendance, removeAttendance } from "@/api/attendance";
import { CircularProgress } from "@/components/charts";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { subjectsAtom } from "@/modal/atom";
import type { Attendance, AttendanceStatus, Subject } from "@/types/types";
import { convertToIST } from "@/util/util";
import { useAtomValue, useSetAtom } from "jotai";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

export const SubjectDashboard = () => {
  const [presentPerct, setPresentPerct] = useState(0);
  const [absentPerct, setAbsentPerct] = useState(0);
  const [canceledPerct, setCanceledPerct] = useState(0);
  const [date, setDate] = useState<Date | undefined>(new Date());
  const { subjectId } = useParams();
  const subjects = useAtomValue(subjectsAtom);
  const setSubjects = useSetAtom(subjectsAtom);
  const subject = subjects.find((e) => e.event_id === subjectId);
  const graph = [
    {
      titile: "Present",
      color: "#4ade80",
      percentage: presentPerct,
    },
    {
      titile: "Absent",
      color: "#f87171",
      percentage: absentPerct,
    },
    {
      titile: "Canceled",
      color: "#facc15",
      percentage: canceledPerct,
    },
  ];

  function calculateAbsentPercentage(s: Subject) {
    const total = s.present_count + s.absent_count + s.canceled_count;
    setAbsentPerct(
      total === 0 ? 0 : Math.floor((s.absent_count * 100) / total),
    );
  }

  function calculateCanceledPercentage(s: Subject) {
    const total = s.present_count + s.absent_count + s.canceled_count;
    setCanceledPerct(
      total === 0 ? 0 : Math.floor((s.canceled_count * 100) / total),
    );
  }

  function calculatePresentPercentage(s: Subject) {
    const total = s.present_count + s.absent_count + s.canceled_count;
    setPresentPerct(
      total === 0 ? 0 : Math.floor((s.present_count * 100) / total),
    );
  }

  function calculatePercentage(s: Subject) {
    calculatePresentPercentage(s);
    calculateAbsentPercentage(s);
    calculateCanceledPercentage(s);
  }

  if (!subject) {
    return null;
  }

  useEffect(() => {
    if (!subject) return;
    calculatePercentage(subject);
  }, [subject]);

  const absentDates: Date[] = subject.attendance
    .map((e) => {
      if (e.attendance_status === "absent") {
        if (e.attendance_date) {
          return new Date(e.attendance_date);
        }
      }
    })
    .filter((e) => e !== undefined);

  const presentDates: Date[] = subject.attendance
    .map((e) => {
      if (e.attendance_status === "present") {
        if (e.attendance_date) {
          return new Date(e.attendance_date);
        }
      }
    })

    .filter((e) => e !== undefined);

  const canceledDates: Date[] = subject.attendance
    .map((e) => {
      if (e.attendance_status === "canceled") {
        if (e.attendance_date) {
          return new Date(e.attendance_date);
        }
      }
    })
    .filter((e) => e !== undefined);

  const markAttendanceHandler = async (status: AttendanceStatus) => {
    if (!subjectId || !date) {
      return;
    }
    const response = await markAttendance(
      date.toISOString(),
      subjectId,
      status,
    );
    if (!subject) {
      return;
    }
    if (response.attendance) {
      calculatePercentage(subject);
      setSubjects((prev: Subject[]) => {
        const arr: Subject[] = prev
          .map((e) => {
            if (e.event_id === subjectId) {
              const newAttendance: Attendance[] = [
                ...e.attendance,
                {
                  attendance_date: new Date(
                    response.attendance.date,
                  ).toISOString(),
                  attendance_status: response.attendance.attended,
                  attendance_id: response.attendance.attendance_id,
                  attendee_id: response.attendance.attendee_id,
                },
              ];
              e.attendance = newAttendance;
              switch (response.attendance.attended) {
                case "present":
                  e.present_count = e.present_count + 1;
                  break;
                case "absent":
                  e.absent_count = e.absent_count + 1;
                  break;
                case "canceled":
                  e.canceled_count = e.canceled_count + 1;
                  break;
              }
              calculatePercentage(e);
            }
            return e;
          })
          .filter((e) => e !== undefined);
        return arr;
      });
    } else if (response.error) {
      toast.error(response.error);
    }
  };

  const removeAttendanceHandler = async (attendanceID: string) => {
    const response = await removeAttendance(attendanceID);
    if (!subject) return;

    if (response.status) {
      setSubjects((prev: Subject[]) => {
        return prev.map((e) => {
          if (e.event_id === subjectId) {
            const newAttendance = e.attendance.filter(
              (a) => a.attendance_id !== attendanceID,
            );
            const updatedSubject = {
              ...e,
              attendance: newAttendance,
              present_count: newAttendance.filter(
                (a) => a.attendance_status === "present",
              ).length,
              absent_count: newAttendance.filter(
                (a) => a.attendance_status === "absent",
              ).length,
              canceled_count: newAttendance.filter(
                (a) => a.attendance_status === "canceled",
              ).length,
            };
            calculatePercentage(updatedSubject);
            return updatedSubject;
          }
          return e;
        });
      });
    } else if (response.error) {
      toast.error(response.error);
    }
  };

  return (
    <div className="mt-24 container mx-auto px-4 sm:px-6 lg:px-44">
      <h1 className="text-3xl font-bold text-foreground mb-2">
        Attendance Dashboard
      </h1>
      <h1 className="font-bold text-xl mb-4 text-muted-foreground">
        {subject?.event_name}
      </h1>
      <div className="mt-10 flex lg:flex-row flex-col gap-5">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md border lg:size-100"
          captionLayout="dropdown"
          modifiers={{
            present: presentDates,
            absent: absentDates,
            canceled: canceledDates,
          }}
          modifiersClassNames={{
            present: "bg-green-400 text-black border rounded-md",
            absent: "bg-red-400 text-black border rounded-md",
            canceled: "bg-yellow-400 text-black border rounded-md",
          }}
        />
        <div className="flex lg:flex-col flex-col-reverse">
          <div className="bg-background">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {graph.map((e) => {
                  return (
                    <div className="bg-card p-6 rounded-lg border shadow-sm">
                      <h2 className="text-lg font-medium text-muted-foreground mb-6">
                        {e.titile}
                      </h2>
                      <div className="flex items-center justify-center">
                        <CircularProgress
                          color={e.color}
                          strokeWidth={12}
                          percentage={e.percentage}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap lg:gap-4 gap-2 lg:my-4 my-2">
            <Button
              onClick={async () => {
                await markAttendanceHandler("present");
              }}
              variant={"default"}
            >
              Present
            </Button>
            <Button
              onClick={async () => {
                await markAttendanceHandler("absent");
              }}
              variant={"secondary"}
            >
              Absent
            </Button>
            <Button
              onClick={async () => {
                await markAttendanceHandler("canceled");
              }}
              variant={"outline"}
            >
              Canceled
            </Button>
            <Button
              onClick={async () => {
                if (!date) return;
                const dateIST = convertToIST(date);
                const formattedDate = dateIST.toISOString().split("T")[0];
                const attendanceRecord = subject.attendance.find(
                  (a: Attendance) => a.attendance_date === formattedDate,
                );
                if (!attendanceRecord || !attendanceRecord.attendance_id) {
                  return;
                }
                await removeAttendanceHandler(attendanceRecord.attendance_id);
              }}
              variant={"destructive"}
            >
              Remove
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
