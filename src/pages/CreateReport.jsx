import { useState } from "react";
import { createReport } from "../services/api";

function CreateReport() {
  const [title, setTitle] = useState("");

  const handleSubmit = async () => {
    try {
      await createReport({ title });
      alert("Report created!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Create Report</h1>

      <input
        type="text"
        placeholder="Report title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default CreateReport;