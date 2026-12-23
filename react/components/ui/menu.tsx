import {
    Table,
    TableBody,
    //TableCaption,
    //TableCell,
    //TableHead,
    //TableHeader,
    TableRow,
} from "./table"

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    //DialogTrigger,
} from "./dialog"

import { Calendar } from "./calendar"
import { Button } from "./buttonMenu"

//import { Draggable } from "react-drag-reorder";
import { useState } from "react";


export function Menu({ open }: any) {

    //const [date, setDate] = useState<boolean>(false)
    const date = false
    const [data, setData] = useState<any>()


    async function getData() {
        const dbRoute = "/data";
        try {
            const response = await fetch(dbRoute);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();
            setData(result.hello)

        } catch (error: any) {
            console.error(error.message);
        }
    }



    return (

        <Dialog open={open}>
            <DialogContent className="bg-[#7b912d] p-2">

                <DialogHeader className="">
                    <div className="rounded-3xl bg-[#ccc5b0] border-[#bd972e] border-b-4 gap-4">
                        <DialogTitle className="flex justify-center mt-4">Semana</DialogTitle>
                        <p className="flex justify-center"> {Calendar(date)}</p>
                        <Button className="" onClick={getData}>{data}</Button>
                    </div>

                </DialogHeader>
                <Table>
                    <TableBody>
                        <TableRow>

                        </TableRow>
                    </TableBody>
                </Table>
            </DialogContent>
        </Dialog>
    )
}
