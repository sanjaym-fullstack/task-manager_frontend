import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  fetchTasks,
  deleteTask,
  updateTask,
  setSelectedTask,
} from "../store/slices/taskSlice";
import { logout } from "../store/slices/authSlice";
import TaskModal from "../components/TaskModal";

const tabs = ["all", "pending", "in-progress", "completed"];

const Tasks = () => {
  const dispatch = useAppDispatch();
  const { tasks } = useAppSelector((s) => s.tasks);
  const { user } = useAppSelector((s) => s.auth);

  const [activeTab, setActiveTab] = useState("all");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchTasks({ status: activeTab }));
  }, [activeTab]);

  const handleStatusChange = (task: any) => {
    const inProgressTask = tasks.find((t) => t.status === "in-progress");

    if (inProgressTask && inProgressTask._id !== task._id) {
      alert("Please finish your active task first to stay focused!");
      return;
    }

    let nextStatus = task.status;
    if (task.status === "pending") nextStatus = "in-progress";
    else if (task.status === "in-progress") nextStatus = "completed";
    else return;

    if (confirm(`Ready to move "${task.title}" to ${nextStatus}?`)) {
      dispatch(
        updateTask({
          id: task._id,
          data: { ...task, status: nextStatus },
        }),
      );
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this task?")) {
      dispatch(deleteTask(id));
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans">
      {/* 🔹 HEADER */}
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              Dashboard
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Welcome back,{" "}
              <span className="text-blue-600">{user?.name || "User"}</span>
            </p>
          </div>

          <button
            onClick={() => dispatch(logout())}
            className="group flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
          >
            <span>Logout</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* 🔹 MAIN */}
      <main className="p-6 max-w-full mx-auto">
        {/* Tabs + Create */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 items-start sm:items-center justify-between">
          <div className="flex p-1 bg-slate-200/50 rounded-2xl w-full sm:w-auto">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`flex-1 px-4 py-2 text-sm font-bold capitalize transition-all rounded-xl ${
                  activeTab === t
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                {t.replace("-", " ")}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              dispatch(setSelectedTask(null));
              setOpen(true);
            }}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            + Create Task
          </button>
        </div>

        {/* Task List */}
        <div className="grid gap-4">
          {tasks.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl py-16 flex flex-col items-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-8 h-8 text-slate-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <p className="text-slate-400 font-medium">
                No tasks found in this category.
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task._id}
                className={`group relative bg-white border border-slate-100 p-5 rounded-2xl shadow-sm transition-all hover:shadow-md hover:border-blue-100 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  task.status === "in-progress"
                    ? "ring-2 ring-blue-500 ring-offset-2"
                    : ""
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-slate-800 text-lg leading-tight">
                      {task.title}
                    </h3>
                    <span
                      className={`text-[10px] uppercase tracking-widest font-black px-2 py-0.5 rounded-md ${
                        task.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : task.status === "in-progress"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm line-clamp-2 max-w-2xl">
                    {task.description}
                  </p>

                  <div className="flex items-center gap-4 mt-3 text-xs font-semibold text-slate-400">
                    <span className="flex items-center gap-1">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {task.duration} mins
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl md:bg-transparent">
                  <button
                    onClick={() => {
                      dispatch(setSelectedTask(task));
                      setOpen(true);
                    }}
                    className="flex-1 md:flex-none px-4 py-2 text-sm font-bold text-slate-600 hover:bg-white hover:shadow-sm rounded-lg transition-all"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleStatusChange(task)}
                    disabled={task.status === "completed"}
                    className={`flex-1 md:flex-none px-5 py-2 text-sm font-bold rounded-lg transition-all shadow-sm ${
                      task.status === "pending"
                        ? "bg-amber-500 hover:bg-amber-600 text-white"
                        : task.status === "in-progress"
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    {task.status === "pending"
                      ? "Start Task"
                      : task.status === "in-progress"
                        ? "Complete"
                        : "Finished"}
                  </button>

                  <button
                    onClick={() => handleDelete(task._id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Task"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Modal */}
      {open && <TaskModal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default Tasks;
