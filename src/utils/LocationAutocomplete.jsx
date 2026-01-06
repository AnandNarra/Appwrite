import { useEffect, useRef, useState } from "react";

const LocationAutocomplete = ({ placeholder, onChange }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const debounceRef = useRef(null);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=5`
      );
      const data = await res.json();
      setResults(data);
    }, 500);
  }, [query]);

  return (
    <div className="relative">
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
      />

      {results.length > 0 && (
        <ul className="absolute z-50 w-full bg-white border rounded-lg shadow max-h-52 overflow-auto">
          {results.map((item) => (
            <li
              key={item.place_id}
              onClick={() => {
                onChange({
                  lat: Number(item.lat),
                  lng: Number(item.lon),
                  name: item.display_name,
                });
                setQuery(item.display_name);
                setResults([]);
              }}
              className="px-3 py-2 cursor-pointer hover:bg-blue-50 text-sm"
            >
              {item.display_name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LocationAutocomplete;
