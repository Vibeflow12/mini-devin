import { Box, Text, useApp, useInput } from "ink";
import { useState } from "react";

export default function App() {
  const { exit } = useApp();

  const [step, setStep] = useState(0);

  const [repoUrl, setRepoUrl] = useState("");
  const [prompt, setPrompt] = useState("");

  const [currentInput, setCurrentInput] = useState("");

  useInput((input: String, key) => {
    // Exit application
    if (key.ctrl && input === "c") {
      exit();
      return;
    }

    // Handle backspace
    if (key.backspace || key.delete) {
      setCurrentInput((previous) => previous.slice(0, -1));
      return;
    }

    // Handle Enter
    if (key.return) {
      if (currentInput.trim() === "") return;

      if (step === 0) {
        setRepoUrl(currentInput.trim());
        setCurrentInput("");
        setStep(1);
      } else if (step === 1) {
        setPrompt(currentInput.trim());
        setCurrentInput("");
        setStep(2);
      }

      return;
    }

    // Capture normal characters
    if (input && !key.ctrl && !key.meta) {
      setCurrentInput((previous) => previous + input);
    }
  });

  return (
    <Box flexDirection="column" gap={1}>
      <Text bold color="green">
        Mini Devin
      </Text>

      <Text color="gray">AI Coding Agent</Text>

      {step === 0 && (
        <Box flexDirection="column">
          <Text>Enter GitHub repository URL:</Text>
          <Text color="cyan">
            {">"} {currentInput}
          </Text>
        </Box>
      )}

      {step === 1 && (
        <Box flexDirection="column">
          <Text color="green">Repository: {repoUrl}</Text>

          <Text>Describe the task:</Text>
          <Text color="cyan">
            {">"} {currentInput}
          </Text>
        </Box>
      )}

      {step === 2 && (
        <Box flexDirection="column">
          <Text color="green">Repository: {repoUrl}</Text>
          <Text color="green">Task: {prompt}</Text>

          <Text bold color="green">
            Inputs received successfully!
          </Text>
        </Box>
      )}
    </Box>
  );
}
