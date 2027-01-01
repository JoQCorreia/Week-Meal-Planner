import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "./dialog"

import {
    Field,
    FieldGroup,
    FieldLabel,
} from "./field"

import { Checkbox } from "./checkbox"
import { Calendar, weekFormatter, nextMon, present as today } from "./calendar"
import { Temporal } from "@js-temporal/polyfill"
import { Reorder } from "motion/react"





export function Menu({ open }: any) {


    const [recList, setList] = useState<String[]>([])

    useEffect(() => {
        const dbRoute = "/recipes";
        async function fetchingRecipes() {
            try {
                const response = await fetch(dbRoute);
                if (!response.ok) {
                    throw new Error(`Response status: ${response.status}`);
                }

                const result = await response.json();
                const list = () => {
                    let recipes = new Array
                    result.map((recipe: any) => {
                        recipes.push(recipe.receita)
                    })
                    return recipes
                }

                setList(list)

            } catch (error: any) {
                console.error(error.message);
            }
        }
        fetchingRecipes()

    }, [])

    //Determines if today is a monday so calendar can start here
    const monday = () => {
        if (today.dayOfWeek === 1) {
            return true
        } else {
            return false
        }
    }

    //Sets start date checkbox
    const [todayStart, setStart] = useState<boolean>(monday())

    return (

        <Dialog open={open}>
            <DialogContent className="bg-[#7b912d] p-2">

                <DialogHeader className="">
                    <div className="rounded-3xl bg-[#ccc5b0] border-[#bd972e] border-b-4 gap-4">
                        <DialogTitle className="flex justify-center mt-4">Semana</DialogTitle>
                        <Calendar today={todayStart}></Calendar>
                        <div className="grid grid-cols-3 grid-rows-2">
                            <FieldGroup className="grid col-start-3 col-end-3 row-start-2 row-end-2 " hidden={monday()}>
                                <Field orientation="horizontal" className="pb-1">
                                    <Checkbox className="" onCheckedChange={() => setStart(!todayStart)}></Checkbox>
                                    <FieldLabel htmlFor="terms-checkbox">Começar hoje?</FieldLabel>
                                </Field>
                            </FieldGroup>
                        </div>
                    </div>

                </DialogHeader>

                <div className="grid grid-cols-6 grid-rows-16 h-[70dvh] max-h-[80dvh]">
                    <div className="grid col-span-2 row-span-16 gap-2">
                        <WeekDay todayStart={todayStart}></WeekDay>
                    </div>
                    <Reorder.Group values={recList} onReorder={setList} className="grid col-span-4 row-span-16 gap-2">
                        {recList.map((recipe: any) => {

                            return (<Reorder.Item key={recipe} value={recipe} className="grid row-span-2 rounded-3xl bg-[#ccc5b0] size-full place-content-center">
                                {recipe}
                            </Reorder.Item>)
                        })}
                    </Reorder.Group>
                </div>
            </DialogContent>
        </Dialog>
    )
}

// Creates week day boxes depending on when calendar starts
function WeekDay({ todayStart }: any) {

    let day: Temporal.PlainDate

    if (todayStart) {
        day = today
    } else {
        day = nextMon
    }


    let week = []
    for (let i = 0; i < 7; i++) {

        week.push(weekFormatter(day, "short")[0].value)
        day = day.add({ days: 1 })
    }


    return (<>{week.map((day) => {
        day = day.toUpperCase()
        return (<div key={day} className="grid row-span-2 rounded-3xl bg-[#ccc5b0] size-full place-content-center">
            {day}
        </div>)
    })}</>)
}
