import type { Subject } from "@/types/types";
import { atom } from "jotai";

export const subjectsAtom = atom<Subject[]>([]);
