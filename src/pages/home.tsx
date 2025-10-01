import { Button } from "@/components/ui/button";
import { Info } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const HomePage = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="min-h-screen w-full relative ">
        <div
          className="absolute inset-0 -z-10 "
          style={{
            backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
        `,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="flex flex-col items-center justify-center min-h-screen gap-5">
          <div className="lg:w-md">
            <div>
              <h1 className="lg:text-6xl text-4xl font-bold lg:text-left text-center">
                Monitor Your
                <br />
                Attendance
              </h1>
              <p className="text-secondary-foreground lg:w-sm w-xs lg:text-left text-center mt-1">
                Get instant insights on your class participation and attendance
                trends
              </p>
            </div>
            <div className="flex flex-col lg:justify-end lg:items-end justify-center items-center gap-3 lg:mt-0 mt-4">
              <Button onClick={() => navigate("/signup")} className="">
                Get Started
              </Button>
              <p className="text-xs text-neutral-400 lg:text-right text-center">
                <Info className="inline-block size-3 mb-0.5 mr-1" />
                Completely Free
                <br />
                No Credit Card Required
              </p>
            </div>
          </div>{" "}
        </div>
      </div>
    </>
  );
};
