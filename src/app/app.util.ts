import { DatePipe, registerLocaleData } from "@angular/common";

export function formatDisplayUsername(username: string | null | undefined): string {
  const usernamePart = username?.split('@', 1)[0] ?? '';
  return usernamePart
    .replace(/[^a-zA-Z0-9]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toUpperCase();
}

export default class Utils {
    static getCurrentDate() {
      const now = new Date();
      const pipe = new DatePipe("en-US");
      let formattedDate = pipe.transform(now, "yyyy-MM-ddTHH:mm:ss.SSS", "UTC");
      formattedDate = formattedDate + "Z";
      return formattedDate;
    }
}