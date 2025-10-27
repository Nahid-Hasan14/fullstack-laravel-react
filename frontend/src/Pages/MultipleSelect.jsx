import React, { useEffect, useState } from "react";
import Select from "react-select";
import axios from "axios";

const MultipleSelect = () => {
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState([]);

  // Backend theke data fetch
  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/products")
      .then(res => {
        // console.log(res)
        const formatted = res.data.map(cat => ({
          value: cat.id,
          label: cat.name
        }));
        setOptions(formatted);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedIds = selected.map(item => item.value);
    console.log("Selected category IDs:", selectedIds);

    // Example post request
    axios.post("http://127.0.0.1:8000/api/example", {
      user_id: 1,
      category_ids: selectedIds
    })
    .then(() => alert("Saved successfully!"));
  };

  return (
    <form onSubmit={handleSubmit}>
      <Select
        options={options}
        isMulti        // ✅ this enables multiple select
        value={selected}
        onChange={setSelected}
        placeholder="Select multiple categories..."
      />
      <button type="submit" style={{ marginTop: "10px" }}>
        Save
      </button>
    </form>
  );
};

export default MultipleSelect;
