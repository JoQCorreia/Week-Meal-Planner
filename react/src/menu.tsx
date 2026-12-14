import {
    Table,
    TableBody,
    //TableCaption,
    TableCell,
    //TableHead,
    //TableHeader,
    TableRow,
} from "../components/ui/table"

//import { Draggable } from "react-drag-reorder";

export function Menu(menu: any) {
    console.log(menu) // TODO: remove after testing
    return (
        <div className="flex h-dvh justify-center items-center bg-gray-100">
            <div className="flex flex-col m-px rounded-xl outline-7 outline-[#e2dbc3] max-w-9/10 h-19/20 bg-[#7b912d] overflow-x-clip">
                <div className="flex justify-center min-h-1/10 items-center bg-[#ccc5b0] border-[#bd972e] border-b-4 "><p className="flex h-min">Semana 1 Dezembro 2026</p></div>
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell className="font-medium">INV001</TableCell>
                            <TableCell>Paid</TableCell>
                            <TableCell>Credit Card</TableCell>
                            <TableCell className="text-right">$250.00</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
