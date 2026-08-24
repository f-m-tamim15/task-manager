export type Status = "todo" | "in-working" | "done";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: Status;
}