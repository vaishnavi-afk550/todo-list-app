import jsPDF from "jspdf";
import toast from "react-hot-toast";

function ExportPDF({ todos }) {

  const downloadPDF = () => {

    if (todos.length === 0) {
      toast.error("No Tasks");
      return;
    }

    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text(
      "Todo Tasks Report",
      20,
      20
    );

    let y = 40;

    todos.forEach((todo, index) => {

      doc.text(
        `${index + 1}. ${todo.text}`,
        20,
        y
      );

      y += 10;

      if (y > 270) {
        doc.addPage();
        y = 20;
      }

    });

    doc.save("Todo-Tasks.pdf");

    toast.success(
      "PDF Downloaded"
    );

  };

  return (
    <button
      onClick={downloadPDF}
      className="
      bg-red-600
      hover:bg-red-700
      text-white
      px-6
      py-3
      rounded-xl
      shadow-lg
      "
    >
      📄 Export PDF
    </button>
  );
}

export default ExportPDF;