
export type TaskPriority = "high" | "medium" | "low"
export type TaskStatus = "in-progress" | "pending" | "completed"
export type Task = {
    id:String,
    title:String,
    description: String,
    priority: TaskPriority,
    status: TaskStatus,
    createdAt: String,
    dueAt: string
  
}