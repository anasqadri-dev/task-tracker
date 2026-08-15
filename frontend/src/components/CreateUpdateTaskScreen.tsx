import React, { useEffect, useState } from "react";
import { Button, Input, Textarea, Spacer, Card, Chip } from "@nextui-org/react";
import { ArrowLeft } from "lucide-react";
import { useAppContext } from "../AppProvider";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { TaskPriority } from "../domain/TaskPriority";
import { DatePicker } from "@nextui-org/date-picker";
import { TaskStatus } from "../domain/TaskStatus";
import { parseDate } from "@internationalized/date";

const CreateUpdateTaskScreen: React.FC = () => {
  const { state, api } = useAppContext();
  const { listId, taskId } = useParams();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [isUpdate, setIsUpdate] = useState(false);
  const [error, setError] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<Date | undefined>(undefined);
  const [priority, setPriority] = useState(TaskPriority.MEDIUM);
  const [status, setStatus] = useState<TaskStatus | undefined>(undefined);

  useEffect(() => {
    const loadInitialData = async () => {
      if (!listId || !taskId) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        if (!state.taskLists.find(tl => tl.id === listId)) {
          await api.getTaskList(listId);
        }

        await api.getTask(listId, taskId);
        
        const task = state.tasks[listId]?.find(t => t.id === taskId);

        if (task) {
          setTitle(task.title);
          setDescription(task.description || "");
          setDueDate(task.dueDate ? new Date(task.dueDate) : undefined);
          setPriority(task.priority || TaskPriority.MEDIUM);
          setStatus(task.status);
        }

        setIsUpdate(true);
      } catch (error) {
        console.error("Error loading task:", error);
        if (axios.isAxiosError(error)) {
          setError(error.response?.data?.message || error.message);
        } else {
          setError("An unknown error occurred");
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadInitialData();
  }, [listId, taskId]);

  useEffect(() => {
    if (listId && taskId && state.tasks[listId]) {
      const task = state.tasks[listId].find(t => t.id === taskId);
      
      if (task) {
        setTitle(task.title);
        setDescription(task.description || "");
        setDueDate(task.dueDate ? new Date(task.dueDate) : undefined);
        setPriority(task.priority || TaskPriority.MEDIUM);
        setStatus(task.status);
      }
    }
  }, [listId, taskId, state.tasks]);

  const createUpdateTask = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (!listId) return;

      if (isUpdate && taskId) {
        await api.updateTask(listId, taskId, {
          id: taskId,
          title,
          description,
          dueDate,
          priority,
          status,
        });
      } else {
        await api.createTask(listId, {
          title,
          description,
          dueDate,
          priority,
          status: undefined,
        });
      }

      navigate(`/task-lists/${listId}`);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || err.message);
      } else {
        setError("An unknown error occurred");
      }
    }
  };

  const handleDateChange = (date: Date | null) => {
    setDueDate(date || undefined);
  };

  const formatDateForPicker = (date: Date | undefined) => {
    if (!date) return undefined;
    return date.toISOString().split('T')[0];
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-stone font-sans text-sm">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream p-6 md:p-12 flex justify-center items-start">
      <div className="w-full max-w-lg">
        <div className="flex items-center space-x-4 mb-8">
          <Button
            variant="light"
            aria-label="Go back"
            onClick={() => navigate(`/task-lists/${listId}`)}
            className="text-stone hover:text-charcoal hover:bg-cream/60 min-w-8 w-10 h-10"
          >
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-light tracking-wide text-charcoal">
              {isUpdate ? "Edit Task" : "New Task"}
            </h1>
            <div className="w-12 h-px bg-gold mt-2"></div>
          </div>
        </div>

        {error && (
          <Card className="mb-6 p-4 bg-red-50/50 border border-red-200/30 rounded-xl">
            <p className="text-sm font-sans text-red-500/80">{error}</p>
          </Card>
        )}

        <div className="bg-white/80 backdrop-blur-sm border border-beige rounded-2xl p-8 shadow-luxury">
          <form onSubmit={createUpdateTask}>
            <div className="mb-6">
              <Input
                label="Title"
                labelPlacement="outside"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                fullWidth
                classNames={{
                  label: "text-sm font-sans font-medium text-charcoal/70 mb-2",
                  input: "text-charcoal font-sans",
                  inputWrapper: "bg-white/90 border-beige rounded-xl focus-within:border-stone transition-all duration-300",
                }}
              />
            </div>

            <div className="mb-6">
              <Textarea
                label="Description"
                labelPlacement="outside"
                placeholder="Enter task description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                fullWidth
                classNames={{
                  label: "text-sm font-sans font-medium text-charcoal/70 mb-2",
                  input: "text-charcoal font-sans",
                  inputWrapper: "bg-white/90 border-beige rounded-xl focus-within:border-stone transition-all duration-300",
                }}
              />
            </div>

            <div className="mb-6">
              <DatePicker
                label="Due Date"
                labelPlacement="outside"
                defaultValue={dueDate ? parseDate(formatDateForPicker(dueDate)!) : undefined}
                onChange={(newDate) => handleDateChange(newDate ? new Date(newDate.toString()) : null)}
                classNames={{
                  label: "text-sm font-sans font-medium text-charcoal/70 mb-2",
                  inputWrapper: "bg-white/90 border-beige rounded-xl focus-within:border-stone transition-all duration-300",
                  input: "text-charcoal font-sans",
                }}
              />
            </div>

            <div className="mb-8">
              <label className="text-sm font-sans font-medium text-charcoal/70 block mb-3">
                Priority
              </label>
              <div className="flex gap-2 flex-wrap">
                {Object.values(TaskPriority).map((p) => (
                  <Chip
                    key={p}
                    color={priority === p ? "default" : "default"}
                    variant={priority === p ? "solid" : "bordered"}
                    onClick={() => setPriority(p)}
                    className={`cursor-pointer transition-all duration-300 ${
                      priority === p 
                        ? "bg-charcoal text-cream border-charcoal" 
                        : "bg-white/60 text-stone border-beige hover:border-stone"
                    }`}
                  >
                    {p}
                  </Chip>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              color="primary"
              fullWidth
              className="bg-charcoal text-cream hover:bg-espresso transition-all duration-300 rounded-xl h-12 font-sans font-medium shadow-luxury hover:shadow-luxury-hover"
            >
              {isUpdate ? "Update Task" : "Create Task"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateUpdateTaskScreen;