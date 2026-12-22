"use client";

import { useState } from "react";

export default function MatomoOptInDisplay() {
  const [optedIn, setOptedIn] = useState(false);

  return (
    <div className="space-y-3">
      <label className="flex items-start gap-2 font-semibold text-slate-800">
        <input
          checked={optedIn}
          className="mt-1 h-4 w-4 shrink-0 accent-[#775a19]"
          onChange={(event) => setOptedIn(event.target.checked)}
          type="checkbox"
        />
        <span>
          {optedIn
            ? "Ihr Besuch dieser Webseite wird aktuell von der Matomo Webanalyse erfasst. Diese Checkbox deaktivieren, um das Opt-out auszuführen."
            : "Ihr Besuch dieser Webseite wird aktuell von der Matomo Webanalyse nicht erfasst. Diese Checkbox aktivieren für Opt-In."}
        </span>
      </label>
      <p className="text-sm font-normal">
        Hinweis: Diese Checkbox ändert nur den angezeigten Text. Matomo ist in
        der aktuellen Website-Version nicht integriert und wird hierdurch nicht
        aktiviert oder deaktiviert.
      </p>
    </div>
  );
}
