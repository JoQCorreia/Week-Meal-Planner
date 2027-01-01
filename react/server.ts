import express from "express"
import ViteExpress from "vite-express"
import { env } from 'node:process'
import helmet from 'helmet'
import { recipes } from "./routes/recipes.ts"

const app = express()

app.get("/recipes", recipes)

env.NODE_ENV = "development"

const server = app.listen(env.PORT || 8080,)

if (env.NODE_ENV === "production") {
    app.use(helmet())
    ViteExpress.config({ mode: "production" })
}

ViteExpress.bind(app, server, () => console.log("Server is listening..."))