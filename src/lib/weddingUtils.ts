const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBengaliDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}

export function formatPad(n: number, lang: "en" | "bn"): string {
  const padded = String(Math.max(0, Math.floor(n))).padStart(2, "0");
  return lang === "bn" ? toBengaliDigits(padded) : padded;
}

function formatIcsDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

/**
 * Generates and downloads a valid .ics Calendar Invite (Apple, Google, Outlook)
 */
export function downloadIcsEvent(params: {
  title: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
  filename: string;
}) {
  const uid = `${params.filename}-${Date.now()}@shubhobibaho`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shubho Bibaho//Bengali Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${formatIcsDate(new Date().toISOString())}`,
    `DTSTART:${formatIcsDate(params.startIso)}`,
    `DTEND:${formatIcsDate(params.endIso)}`,
    `SUMMARY:${params.title.replace(/,/g, "\\,")}`,
    `DESCRIPTION:${params.description.replace(/\n/g, "\\n").replace(/,/g, "\\,")}`,
    `LOCATION:${params.location.replace(/,/g, "\\,")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([lines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${params.filename}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
