import { useEffect, useState } from "react";
import "./App.css";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./components/ui/table";

const BACKEND_URL = "http://15.207.119.9:8080/";

type File = {
	fileType: "DIRECTORY" | "FILE";
	path: string;
  size: number;
	lastModified: Date;
};

const KB = 1024;
const MB = 1024 * 1024;
const GB = 1024 * 1024 * 1024;

function getFileSizeInReadableUnits(fileSize: number) {
  if (0 <= fileSize && fileSize < KB) {
    return `${fileSize}B`;
  }
  if (fileSize < MB) {
    return `${(fileSize / KB).toFixed(0)}K`;
  }
  if (fileSize < GB) {
    return `${(fileSize / MB).toFixed(0)}M`;
  }
  return `${(fileSize / GB).toFixed(0)}G`;
}

function App() {
	const [files, setFiles] = useState<File[]>([]);

	useEffect(() => {
		fetch(`${BACKEND_URL}/${window.location.pathname}`)
			.then((res) => res.json())
			.then((data: any[]) =>
				setFiles(
					data.map((file) => ({
						...file,
						lastModified: new Date(file.lastModified),
					})),
				),
			)
			.catch(() => {});
	}, []);

	return (
		<div className="w-full h-full flex pl-3 pt-3">
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead colSpan={10}>Name</TableHead>
						<TableHead>Size</TableHead>
						<TableHead>Last Modified</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{files.map((file, index) => (
						<TableRow key={index} onSelect={(e) => console.log(e)}>
							<TableCell colSpan={10}>
								{file.fileType === "DIRECTORY" ? (
									<a
										className="text-blue-600 hover:underline"
										href={`${window.location.href}${file.path}`}
									>
										{file.path}
									</a>
								) : (
									<span>{file.path}</span>
								)}
							</TableCell>
							<TableCell colSpan={1}>
								{file.fileType === "DIRECTORY" ? "-" : getFileSizeInReadableUnits(file.size)}
							</TableCell>
							<TableCell colSpan={1}>{file.lastModified.toDateString()}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
}

export default App;
