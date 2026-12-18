import { SandpackProvider } from "@codesandbox/sandpack-react";
import CodeEditor from "./components/CodeEditor";
import Preview from "./components/Preview";
import { DEFAULT_CODE } from "./constants";
import "./App.css";

export default function App() {
  return (
    <SandpackProvider
      template="vanilla"
      theme="dark"
      files={{
        "/index.html": {
          code: DEFAULT_CODE.html,
        },
        "/styles.css": {
          code: DEFAULT_CODE.css,
        },
        "/index.js": {
          code: DEFAULT_CODE.javascript,
        },
      }}
    >
      <div className="layout">
        <div className="pane">
          <CodeEditor />
        </div>
        <div className="pane">
          <Preview />
        </div>
      </div>
    </SandpackProvider>
  );
}
