//useMessagePopup.js
//responsible for closing the message popup automatically.

import { useEffect } from "react";

function useMessagePopup(autoClose, onClose) {
  useEffect(() => {
    if (!autoClose) return;

    const timer = setTimeout(() => {
      onClose();
    }, 800);

    return () => clearTimeout(timer);
  }, [autoClose, onClose]);
}

export default useMessagePopup;
