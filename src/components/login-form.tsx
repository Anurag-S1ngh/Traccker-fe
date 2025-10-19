import { login } from "@/api/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRef, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const navigate = useNavigate();
  const emailInputRef = useRef<HTMLInputElement>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  const loginHandler = async (e: FormEvent) => {
    e.preventDefault();
    if (!emailInputRef.current || !passwordInputRef.current) {
      return;
    }
    const response = await login(
      emailInputRef.current.value,
      passwordInputRef.current.value,
    );
    if (response.token) {
      localStorage.setItem("Authorization", response.token);
      navigate("/dashboard");
    } else if (response.error) {
      toast.error(response.error);
    }
  };

  return (
    <form
      onSubmit={loginHandler}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Login to your account</h1>
      </div>
      <div className="grid gap-6">
        <Button
          onClick={() => {
            window.location.href =
              "https://traccker-be.anuragcode.me/auth/google"; // backend url http://localhost:8000/auth/google
          }}
          variant="outline"
          size={"lg"}
          className="size-32 mx-auto flex flex-col"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-8"
          >
            <path d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z"></path>
          </svg>

          <span className="text-neutral-300">
            Login with
            <br /> Google
          </span>
        </Button>
      </div>
    </form>
  );
}
