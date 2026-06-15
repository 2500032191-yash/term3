import { useState } from "react";

const Filters = ({ onApply }) => {
  const [date, setDate] = useState("");

  return (
    <div>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={() => onApply({ date })}>
        Apply Filters
      </button>
    </div>
  );
};

export default Filters;