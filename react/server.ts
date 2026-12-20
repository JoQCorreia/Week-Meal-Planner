import express from "express"
import ViteExpress from "vite-express"
import { env } from 'node:process'
import helmet from 'helmet'

const app = express()

//app.use(helmet())

app.get("/data", (_, res) => res.send({ hello: "Hello from express typèscript!" }))

env.NODE_ENV = "development"

const server = app.listen(env.PORT || 8080,)

if (env.NODE_ENV === "production") {

    ViteExpress.config({ mode: "production" })
}

ViteExpress.bind(app, server, () => console.log("Server is listening..."))