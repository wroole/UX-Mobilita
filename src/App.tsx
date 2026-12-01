import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ContactDialog, { type ContactKind } from "./components/ContactDialog";
import GuidelinesPanel, { GuidelinesContext } from "./components/Guidelines";
import { AppHeader } from "./components/Layout";
import { fileExtension, validatePassportFile, type UploadError, type UploadedFile } from "./lib/upload";
import Dashboard from "./screens/Dashboard";
import Passport, { type PassportState } from "./screens/Passport";
import Support from "./screens/Support";

type Screen = "dashboard" | "passport" | "support";

const UPLOAD_DURATION_MS = 1200; // simulated upload, there is no backend

export default function App() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [passportState, setPassportState] = useState<PassportState>("not-started");
  const [uploadError, setUploadError] = useState<UploadError | null>(null);
  const [file, setFile] = useState<UploadedFile | null>(null);
  const [passportReady, setPassportReady] = useState(false);
  const [guidelinesOpen, setGuidelinesOpen] = useState(false);
  const [contact, setContact] = useState<ContactKind | null>(null);
  const uploadTimer = useRef<number | undefined>(undefined);
  const isFirstScreen = useRef(true);

  const guidelinesApi = useMemo(() => ({ open: () => setGuidelinesOpen(true) }), []);
  const closeGuidelines = useCallback(() => setGuidelinesOpen(false), []);
  const closeContact = useCallback(() => setContact(null), []);

  // New screen: start at the top and move focus to its title.
  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (isFirstScreen.current) {
      isFirstScreen.current = false;
      return;
    }
    document.querySelector<HTMLElement>("main h1")?.focus();
  }, [screen]);

  // A file dropped next to the drop zone must not make the browser open it instead of the app.
  useEffect(() => {
    const block = (e: DragEvent) => {
      if (e.dataTransfer?.types.includes("Files")) e.preventDefault();
    };
    window.addEventListener("dragover", block);
    window.addEventListener("drop", block);
    return () => {
      window.removeEventListener("dragover", block);
      window.removeEventListener("drop", block);
    };
  }, []);

  useEffect(() => () => window.clearTimeout(uploadTimer.current), []);

  const handleFile = (picked: File) => {
    window.clearTimeout(uploadTimer.current);
    setFile({ name: picked.name, size: picked.size });
    const error = validatePassportFile(picked);
    if (error) {
      setUploadError(error);
      setPassportState("failed");
      return;
    }
    setUploadError(null);
    setPassportState("uploading");
    uploadTimer.current = window.setTimeout(() => setPassportState("uploaded"), UPLOAD_DURATION_MS);
  };

  const resetScenario = () => {
    window.clearTimeout(uploadTimer.current);
    setPassportState("not-started");
    setUploadError(null);
    setFile(null);
    setPassportReady(false);
    setScreen("dashboard");
  };

  // Prefill the support message with what went wrong, so the student doesn't have to describe it again.
  const supportPrefill =
    passportState === "failed" && file && uploadError
      ? uploadError === "format"
        ? `I can't upload my passport. My file "${file.name}" is ${fileExtension(file.name) ?? "not a PDF"} and I don't know how to convert it to PDF.`
        : uploadError === "size"
          ? `I can't upload my passport. My PDF "${file.name}" is larger than 10 MB and I don't know how to make it smaller.`
          : `I can't upload my passport. My file "${file.name}" is reported as empty.`
      : "";

  return (
    <GuidelinesContext.Provider value={guidelinesApi}>
      <div className="flex min-h-[100dvh] w-full flex-col">
        <AppHeader onGoHome={() => setScreen("dashboard")} />
        {screen === "dashboard" && (
          <Dashboard
            passportReady={passportReady}
            onRestart={resetScenario}
            onOpenPassport={() => setScreen("passport")}
            onContactSupport={() => setScreen("support")}
          />
        )}
        {screen === "passport" && (
          <Passport
            state={passportState}
            error={uploadError}
            file={file}
            onBack={() => setScreen("dashboard")}
            onFile={handleFile}
            onGetSupport={() => setScreen("support")}
            onMarkReady={() => {
              setPassportReady(true);
              setScreen("dashboard");
            }}
          />
        )}
        {screen === "support" && (
          <Support
            backLabel={passportReady ? "Back to documents" : "Back to passport"}
            onBack={() => setScreen(passportReady ? "dashboard" : "passport")}
            onContact={setContact}
          />
        )}
        {guidelinesOpen && (
          <GuidelinesPanel
            onClose={closeGuidelines}
            onContactSupport={
              screen === "support"
                ? undefined
                : () => {
                    setGuidelinesOpen(false);
                    setScreen("support");
                  }
            }
          />
        )}
        {contact && (
          <ContactDialog kind={contact} prefill={contact === "support" ? supportPrefill : ""} onClose={closeContact} />
        )}
      </div>
    </GuidelinesContext.Provider>
  );
}
