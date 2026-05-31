"use client";

import { useEffect, useState } from "react";
import IonIcon from "@/app/components/IonIcon";

export default function Toast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => setVisible(true), 3000);
    const hideTimer = setTimeout(() => setVisible(false), 9000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className={`notification-toast ${visible ? "show" : ""}`}>
      <button className="toast-close" onClick={() => setVisible(false)}>
        <IonIcon name="close-outline" />
      </button>
      <img
        src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=200&q=80"
        alt="Rose Gold Earrings"
      />
      <div>
        <div className="toast-label">Just purchased</div>
        <div className="toast-title">Rose Gold Earrings</div>
        <div className="toast-meta">2 minutes ago · Tunis</div>
      </div>
    </div>
  );
}
