import { useEffect, useState } from "react";
import "./App.css";

const BACKEND_URL = "http://localhost:8080";

type File = {
  fileType: "DIRECTORY" | "FILE";
  path: string;
};

function App() {
  const [files, setFiles] = useState<File[]>([]);

  useEffect(() => {
    fetch(`${BACKEND_URL}/paths${window.location.pathname}`)
      .then((res) => res.json())
      .then((data) => setFiles(data))
      .catch(() => {});
  }, []);

  return (
    <div className="page">
      <div className="container">
        {files.map((file, index) =>
          file.fileType === "DIRECTORY" ? (
            <a href={`${window.location.href}${file.path}`} key={index}>
              {file.path}
            </a>
          ) : (
            <span key={index}>{file.path}</span>
          ),
        )}
      </div>
    </div>
  );
}

export default App;
