import { useCallback, useEffect, useMemo, useState } from "react";
import FilePicker, { type PickedFile } from "./components/FilePicker";
import { AppHeader } from "./components/Layout";
import GuidelinesPanel, { GuidelinesContext } from "./components/Guidelines";
import Dashboard from "./screens/Dashboard";
import Passport, { type PassportState } from "./screens/Passport";
import Support from "./screens/Support";

type Screen = "dashboard" | "passport" | "support";

export default function App() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [passportState, setPassportState] = useState<PassportState>("not-started");
  const [passportReady, setPassportReady] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [guidelinesOpen, setGuidelinesOpen] = useState(false);
  const guidelinesApi = useMemo(() => ({ open: () => setGuidelinesOpen(true) }), []);
  const closeGuidelines = useCallback(() => setGuidelinesOpen(false), []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [screen, passportState]);

  const closePicker = useCallback(() => setPickerOpen(false), []);

  const resetScenario = () => {
    setPassportState("not-started");
    setPassportReady(false);
    setScreen("dashboard");
  };

  const handleOpenFile = (file: PickedFile) => {
    setPickerOpen(false);
    setPassportState(file === "pdf" ? "uploaded" : "failed");
  };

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
            onBack={() => setScreen("dashboard")}
            onChooseFile={() => setPickerOpen(true)}
            onGetSupport={() => setScreen("support")}
            onMarkReady={() => {
              setPassportReady(true);
              setScreen("dashboard");
            }}
          />
        )}
        {screen === "support" && (
          <Support onBack={() => setScreen(passportReady ? "dashboard" : "passport")} />
        )}
        {pickerOpen && <FilePicker onCancel={closePicker} onOpen={handleOpenFile} />}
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
      </div>
    </GuidelinesContext.Provider>
  );
}
