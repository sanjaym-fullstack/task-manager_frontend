import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { createTask, updateTask } from "../store/slices/taskSlice";

const TaskModal = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useAppDispatch();
  const { selectedTask } = useAppSelector((s) => s.tasks);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
    duration: 0,
  });

  useEffect(() => {
    if (selectedTask) {
      setForm(selectedTask);
    }
  }, [selectedTask]);

  const handleSubmit = async () => {
    if (selectedTask) {
      await dispatch(updateTask({ id: selectedTask._id, data: form }));
    } else {
      await dispatch(createTask(form));
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Animated Overlay */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-100 overflow-hidden transform transition-all">
        <div className="p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              {selectedTask ? "Update Task" : "New Task"}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {selectedTask
                ? "Modify your task details below."
                : "Fill in the details to track your progress."}
            </p>
          </div>

          <div className="space-y-5">
            {/* Title Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                Task Title
              </label>
              <input
                placeholder="e.g., Design System Update"
                className="w-full bg-slate-50 border-0 ring-1 ring-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none text-slate-800 placeholder:text-slate-400"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>

            {/* Description Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                Description
              </label>
              <textarea
                placeholder="Briefly describe the objective..."
                rows={3}
                className="w-full bg-slate-50 border-0 ring-1 ring-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none text-slate-800 placeholder:text-slate-400 resize-none"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Status Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                  Status
                </label>
                <div className="relative">
                  <select
                    className="w-full bg-slate-50 border-0 ring-1 ring-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none text-slate-700 appearance-none cursor-pointer"
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option value="pending">⏳ Pending</option>
                    <option value="in-progress">🚀 In Progress</option>
                    <option value="completed">✅ Completed</option>
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Duration Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">
                  Mins
                </label>
                <input
                  type="number"
                  placeholder="30"
                  className="w-full bg-slate-50 border-0 ring-1 ring-slate-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none text-slate-800"
                  value={form.duration}
                  onChange={(e) =>
                    setForm({ ...form, duration: Number(e.target.value) })
                  }
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-8">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 text-sm font-bold text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all"
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-200 active:scale-[0.98] transition-all"
            >
              {selectedTask ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
