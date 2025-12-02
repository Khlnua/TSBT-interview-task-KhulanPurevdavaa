import TaskOne from "@/components/TaskOne";
import TaskTwo from "@/components/TaskTwo";
import TaskThree from "@/components/TaskThree";

export default function Home() {
  return (
    <div className="bg-blue-100 flex flex-col gap-10 p-10">
    <TaskOne />
    <TaskTwo /> 
    <TaskThree />  
    </div>
  )
}
