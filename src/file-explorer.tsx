import { useState } from "react";

type FileData = Readonly<{
  id: number;
  name: string;
  children?: ReadonlyArray<FileData>;
}>;

export default function FileExplorer({
  data,
}: Readonly<{ data: ReadonlyArray<FileData> }>) {
  const directories = data.filter((item) => item.children);
  const files = data.filter((item) => !item.children);

  directories.sort((a, b) => a.name.localeCompare(b.name));
  files.sort((a, b) => a.name.localeCompare(b.name));

  const list = [...directories, ...files];

  return (
    <div>
      {list.map((item) => {
        return <RenderFile file={item} key={item?.id} />;
      })}
    </div>
  );
}

function RenderFile({ file }: Readonly<{ file: FileData }>) {
  const [isExpand, setIsExpand] = useState(false);
  const isDirectory = file.children !== undefined;

  const handleOnClick = () => {
    setIsExpand((prev) => !prev);
  };

  return (
    <div>
      {isDirectory ? (
        <div
          style={{
            cursor: "pointer",
            padding: "4px 0",
            display: "flex",
            alignItems: "center",
            gap: 3,
          }}
          onClick={handleOnClick}
        >
          <p>{file.name}</p>
          <div style={{ fontWeight: 700 }}>{isExpand ? "-" : "+"}</div>
        </div>
      ) : (
        <div style={{ padding: "4px 0" }}>
          <p>{file.name}</p>
        </div>
      )}
      {isDirectory && isExpand && (
        <div style={{ paddingLeft: 20 }}>
          <FileExplorer data={file?.children ?? []} />
        </div>
      )}
    </div>
  );
}
