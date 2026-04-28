import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import api from "../../api/axios";

export interface Task {
  _id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  duration: number;
  createdAt: string;
}

interface TaskState {
  tasks: Task[];
  selectedTask: Task | null;
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  selectedTask: null,
  loading: false,
  error: null,
};

// 🔹 FETCH ALL
export const fetchTasks = createAsyncThunk(
  "tasks/fetch",
  async (params: { status?: string; search?: string }) => {
    const query = new URLSearchParams(params as any).toString();
    const res = await api.get(`/tasks?${query}`);
    return res.data;
  },
);

// 🔹 CREATE
export const createTask = createAsyncThunk(
  "tasks/create",
  async (data: any) => {
    const res = await api.post("/tasks", {
      title: data.title,
      description: data.description,
      status: data.status,
      duration: data.duration,
    });
    return res.data.data;
  },
);

// 🔹 UPDATE
export const updateTask = createAsyncThunk(
  "tasks/update",
  async ({ id, data }: { id: string; data: any }) => {
    const res = await api.put(`/tasks/${id}`, {
      title: data.title,
      description: data.description,
      status: data.status,
      duration: data.duration,
    });
    return res.data.data;
  },
);

// 🔹 DELETE
export const deleteTask = createAsyncThunk(
  "tasks/delete",
  async (id: string) => {
    await api.delete(`/tasks/${id}`);
    return id;
  },
);

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setSelectedTask: (state, action: PayloadAction<Task | null>) => {
      state.selectedTask = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload.data;
      })

      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.unshift(action.payload);
      })

      .addCase(updateTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.map((t) =>
          t._id === action.payload._id ? action.payload : t,
        );
      })

      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((t) => t._id !== action.payload);
      });
  },
});

export const { setSelectedTask } = taskSlice.actions;
export default taskSlice.reducer;
