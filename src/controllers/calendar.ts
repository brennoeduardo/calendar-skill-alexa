import { google } from "googleapis";
import { googleAuth } from "../services/googleAuth.js";

export async function getCalendar(data?: string) {

    const auth = await googleAuth()

    const start = data? new Date(`${data}T00:00:00-03:00`) : new Date();

    const end = data ? new Date(`${data}T00:00:00-03:00`) : undefined;

    if (end) end.setDate(end.getDate() + 1);

    const calendar = google.calendar({ version: 'v3', auth })

    const getAgender = await calendar.events.list({
        calendarId: 'primary',
        timeMin: start.toISOString(),
        timeMax: end?.toISOString(),
        maxResults: 10,
        singleEvents: true,
        orderBy: 'startTime',
    })

    const agender = getAgender.data.items?.map((item) => {
        return {
            title: item.summary,
            start: item.start,
            end: item.end,
        }
    })

    return agender

}