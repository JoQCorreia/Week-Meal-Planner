import { Intl, Temporal } from "@js-temporal/polyfill"

export const present = Temporal.Now.plainDateISO()

//Determines next monday
export const nextMon = present.add({ days: (8 - present.dayOfWeek) })

//Holds formatted calendar strings
class DateCalendar {
    weekDay: string;
    day: string;
    month: string;
    year: string;
    constructor(format: any) {
        this.weekDay = format[0].value;
        this.day = format[2].value;
        this.month = format[4].value;
        this.year = format[6].value;
    }
}


export function Calendar({ today }: any) {

    let weekFormat

    // Determines whether calendar date is the present day or next monday
    if (today) {
        weekFormat = weekFormatter(present, "long")
    } else {
        weekFormat = weekFormatter(nextMon, "long")
    }
    const date = new DateCalendar(weekFormat)

    return (<><p className="flex justify-center"> {`${date.weekDay.replace(date.weekDay.slice(0, 1), date.weekDay.slice(0, 1).toUpperCase())}, ${weekFormat[2].value} de ${date.month.replace(date.month.slice(0, 1), date.month.slice(0, 1).toUpperCase())} de ${weekFormat[6].value}`}</p></>)
}

export function weekFormatter(date: Temporal.PlainDate, type: "long" | "short" | "narrow" | undefined) { return Intl.DateTimeFormat("pt-PT", { weekday: type, day: "numeric", month: "long", year: "numeric" }).formatToParts(date) }