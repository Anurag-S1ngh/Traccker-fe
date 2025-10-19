import { getEvents } from "@/api/event";
import { AddSubject } from "@/components/add-subject";
import { SubjectCard } from "@/components/subject-card";
import { subjectsAtom } from "@/modal/atom";
import type { Subject } from "@/types/types";
import { useAtomValue, useSetAtom } from "jotai";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function Dashboard() {
  const subjects = useAtomValue(subjectsAtom);
  const navigate = useNavigate();
  const setSubjects = useSetAtom(subjectsAtom);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSubjects() {
      setLoading(true);
      const response = await getEvents();
      setLoading(false);
      if (response.events) {
        setSubjects(response.events ?? []);
      } else if (response.error) {
        if (response.error === "unauthorized") {
          navigate("/login");
        } else {
          toast.error(response.error);
        }
      }
    }
    fetchSubjects();
  }, []);

  if (loading) {
    return <div></div>;
  }

  return (
    <div className="mt-24 container mx-auto px-4 sm:px-6 lg:px-44">
      <h1 className="font-bold text-4xl ">Dashboard</h1>
      <div className="mt-5">
        <AddSubject />
      </div>
      <div className="mt-12 flex gap-4 flex-wrap">
        {subjects.map((subject: Subject) => {
          const total =
            subject.present_count +
            subject.absent_count +
            subject.canceled_count;
          const presentPerct =
            total > 0 ? Math.floor((subject.present_count * 100) / total) : 0;

          return (
            <SubjectCard
              key={subject.event_id}
              id={subject.event_id}
              presentPerct={presentPerct}
              name={subject.event_name}
              onClick={() => navigate(`/subject/${subject.event_id}`)}
            />
          );
        })}{" "}
      </div>
    </div>
  );
}
