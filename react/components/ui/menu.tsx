import {
    Table,
    TableBody,
    //TableCaption,
    //TableCell,
    //TableHead,
    //TableHeader,
    TableRow,
} from "./table"

import { Calendar } from "./calendar"
import { Button } from "./button"

//import { Draggable } from "react-drag-reorder";
import { useState } from "react";

export function Menu(menu: any) {
    console.log(menu) // TODO: remove after testing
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
        <div className="flex h-dvh justify-center items-center bg-gray-100">

            <div className="flex flex-col m-px rounded-xl outline-7 outline-[#e2dbc3] max-w-120 max-h-260 h-dvh w-dvw bg-[#7b912d] overflow-x-clip">

                <div className="flex flex-col justify-center min-h-1/10 items-center bg-[#ccc5b0] border-[#bd972e] border-b-4 ">
                    <p className="flex"> {Calendar(date)}</p>
                    <Button className="flex " onClick={getData}>{data}</Button>
                </div>

                <Table>
                    <TableBody>
                        <TableRow>

                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
