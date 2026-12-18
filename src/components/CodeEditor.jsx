import Editor from "@monaco-editor/react";
import { useSandpack } from "@codesandbox/sandpack-react";

export default function CodeEditor() {
  const { sandpack } = useSandpack();
  const { activeFile, files } = sandpack;

  // Sandpack ko source of truth rakhte hai, taaki editor aur preview sync rahein
  const handleChange = (value) => {
    sandpack.updateFile(activeFile, value ?? "");
  };

  const getLanguage = (file) => {
    if (file.endsWith(".html")) return "html";
    if (file.endsWith(".css")) return "css";
    if (file.endsWith(".js")) return "javascript";
    return "javascript";
  };

  const currentFile = files[activeFile];

  if (!currentFile) return null;

  return (
    <Editor
      height="100%"
      theme="vs-dark"
      path={activeFile}
      language={getLanguage(activeFile)}
      value={currentFile.code}
      onChange={handleChange}
      options={{
        minimap: { enabled: false },
        fontSize: 14,
        automaticLayout: true,
      }}
    />
  );
}