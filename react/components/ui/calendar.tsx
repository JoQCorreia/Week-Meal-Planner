import { Intl, Temporal } from "@js-temporal/polyfill"

export function Calendar({ today }: any) {
    const present = Temporal.Now.plainDateISO()



    if (today) {

        const weekFormat = weekFormatter(present, "long")
        const date = {
            weekDay: weekFormat[0].value,
            day: weekFormat[2].value,
            month: weekFormat[4].value,
            year: weekFormat[6].value,

        }


        return (<><p className="flex justify-center"> {`${date.weekDay.replace(date.weekDay.slice(0, 1), date.weekDay.slice(0, 1).toUpperCase())}, ${weekFormat[2].value} de ${date.month.replace(date.month.slice(0, 1), date.month.slice(0, 1).toUpperCase())} de ${weekFormat[6].value}`}</p></>)

    } else {

        const dayToAdd = (8 - present.dayOfWeek)
        const nextMon = present.add({ days: dayToAdd })
        const weekFormat = weekFormatter(nextMon, "long")
        const date = {
            weekDay: weekFormat[0].value,
            day: weekFormat[2].value,
            month: weekFormat[4].value,
            year: weekFormat[6].value,

        }

        return (<><p className="flex justify-center">{`${date.weekDay.replace(date.weekDay.slice(0, 1), date.weekDay.slice(0, 1).toUpperCase())}, ${weekFormat[2].value} de ${date.month.replace(date.month.slice(0, 1), date.month.slice(0, 1).toUpperCase())} de ${weekFormat[6].value}`}</p></>)
    }
}

export function weekFormatter(date: Temporal.PlainDate, type: "long" | "short" | "narrow" | undefined) { return Intl.DateTimeFormat("pt-PT", { weekday: type, day: "numeric", month: "long", year: "numeric" }).formatToParts(date) }