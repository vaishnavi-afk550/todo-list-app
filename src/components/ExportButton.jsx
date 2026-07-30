import { FaDownload } from "react-icons/fa";
import toast from "react-hot-toast";

function ExportButton({ todos }) {

  const exportJSON = () => {

    if (todos.length === 0) {
      toast.error("No Tasks Found");
      return;
    }

    const data = JSON.stringify(todos, null, 2);

    const blob = new Blob(
      [data],
      {
        type: "application/json",
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "Todo-Tasks.json";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

    toast.success("Tasks Downloaded Successfully");
  };

  return (
    <button
      onClick={exportJSON}
      className="
      flex
      items-center
      gap-2
      bg-indigo-600
      hover:bg-indigo-700
      text-white
      px-6
      py-3
      rounded-xl
      shadow-lg
      transition-all
      duration-300
      hover:scale-105
      "
    >
      <FaDownload />

      Download Tasks
    </button>
  );
}

export default ExportButton;