import express from "express"
import cors from "cors"
import checkCityCount from "city-count"

const app = express()
app.use(cors())

let users = [{name:"Saurabh",city:"Mumbai"},{name:"Tejas",city:"pune"},{name:"Manas",city:"mumbai"}]

app.get("/api/v1/users",(req,res)=>{


    let count = checkCityCount(users,"mumbai")
    console.log(count)

    res.send(users)

})


app.listen(8000,()=>{
    console.log("Server Up and Running")
})