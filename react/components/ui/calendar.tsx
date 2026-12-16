import { Intl, Temporal } from "@js-temporal/polyfill"

export function Calendar(today: boolean) {
    const present = Temporal.Now.plainDateISO()

    if (today) {

        const weekFormat = Intl.DateTimeFormat("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "2-digit" }).formatToParts(present)

        const date = {
            weekDay: weekFormat[0].value,
            day: weekFormat[2].value,
            month: weekFormat[4].value,
            year: weekFormat[6].value,

        }

        return `Semana de ${date.weekDay.replace(date.weekDay.slice(0, 1), date.weekDay.slice(0, 1).toUpperCase())}, ${weekFormat[2].value} de ${date.month.replace(date.month.slice(0, 1), date.month.slice(0, 1).toUpperCase())} de ${weekFormat[6].value}`

    } else {

        const dayToAdd = (8 - present.dayOfWeek)
        const nextMon = present.add({ days: dayToAdd })
        const weekFormat = Intl.DateTimeFormat("pt-PT", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).formatToParts(nextMon)

        const date = {
            weekDay: weekFormat[0].value,
            day: weekFormat[2].value,
            month: weekFormat[4].value,
            year: weekFormat[6].value,

        }

        return `Semana de ${date.weekDay.replace(date.weekDay.slice(0, 1), date.weekDay.slice(0, 1).toUpperCase())}, ${weekFormat[2].value} de ${date.month.replace(date.month.slice(0, 1), date.month.slice(0, 1).toUpperCase())} de ${weekFormat[6].value}`

    }
}