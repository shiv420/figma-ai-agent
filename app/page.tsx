"use client";
//import { getFigmaFileSync } from "./lib/figma";

export default function Home() {
  /*const [data, setData] = useState("");

  const handleClick = async () => {
    const response = getFigmaFileSync();
    setData(response);
  };*/

  return (
    <div className="p-4">
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Fetch Figma File
      </button>
      <textarea
        value={"Invoked from ts"}
        readOnly
        rows={20}
        cols={80}
        className="mt-4 w-full border p-2"
      />
    </div>
  );
}
