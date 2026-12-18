import { SandpackPreview } from "@codesandbox/sandpack-react";

export default function Preview() {
  return (
    <SandpackPreview
      style={{ height: "100%" }}
      showOpenInCodeSandbox={false}
    />
  );
}