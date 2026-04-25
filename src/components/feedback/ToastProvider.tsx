import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";

interface ToastContextValue {
  showSuccess: (message?: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: PropsWithChildren) {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);

  const showSuccess = useCallback((nextMessage = "操作成功") => {
    setMessage(nextMessage);
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [visible, message]);

  const value = useMemo(
    () => ({
      showSuccess,
    }),
    [showSuccess],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed right-5 top-5 z-[100]">
        {visible ? (
          <div className="rounded-2xl bg-stone-950 px-5 py-3 text-base font-semibold text-white shadow-[0_14px_30px_rgba(0,0,0,0.24)]">
            {message}
          </div>
        ) : null}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("请在 ToastProvider 中使用 useToast");
  }
  return context;
}
