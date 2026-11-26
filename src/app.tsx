import FileExplorer from "./file-explorer";
import { data } from "./data/files-data";

export default function App() {
  return <FileExplorer data={data} />;
}
