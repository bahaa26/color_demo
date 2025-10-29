import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import API from "../services/api";

const ColorSelector = () => {
  const userId = 1; // static for demo
  const { control, handleSubmit, reset, setValue } = useForm({
    defaultValues: { colors: [] },
  });

  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load color list on button click
  const handleLoad = async () => {
    setLoading(true);
    try {
      const res = await API.get("/colors");
      const colorOptions = res.data.map((color) => ({
        value: color.id,
        label: color.name,
      }));
      setOptions(colorOptions);

      // Fetch existing user colors
      const saved = await API.get(`/user-colors/${userId}`);
      if (saved.data.selected_colors) {
        const selectedIds = saved.data.selected_colors.split(",").map(Number);
        const selectedOptions = colorOptions.filter((opt) =>
          selectedIds.includes(opt.value)
        );
        setValue("colors", selectedOptions);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to load colors");
    } finally {
      setLoading(false);
    }
  };

  // Save selected colors
  const onSubmit = async (data) => {
    const selectedIds = data.colors.map((c) => c.value).join(",");
    try {
      await API.post(`/user-colors/${userId}`, {
        selected_colors: selectedIds,
      });
      alert("✅ Saved successfully!");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save!");
    }
  };

  // Clear & reload from DB
  const handleClear = async () => {
    try {
      reset({ colors: [] });
      const saved = await API.get(`/user-colors/${userId}`);
      if (saved.data.selected_colors) {
        const selectedIds = saved.data.selected_colors.split(",").map(Number);
        const selectedOptions = options.filter((opt) =>
          selectedIds.includes(opt.value)
        );
        setValue("colors", selectedOptions);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-5 border rounded-xl shadow-md bg-white">
      <h2 className="text-2xl font-semibold mb-4 text-center">🎨 Color Selector</h2>

      <div className="flex justify-center gap-3 mb-4">
        <button
          onClick={handleLoad}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Loading..." : "Load Colors"}
        </button>

        <button
          onClick={handleClear}
          className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
        >
          Clear
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Controller
          name="colors"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              options={options}
              isMulti
              placeholder="Select colors..."
              styles={{
                control: (base) => ({
                  ...base,
                  borderColor: "#d1d5db",
                  borderRadius: "0.5rem",
                }),
              }}
            />
          )}
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default ColorSelector;
