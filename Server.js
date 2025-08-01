const express=require("express")
const fs=require("fs")
const app=express()
app.use(express.json())

app.post("/dishes",(req,res)=>{
    const newdish=req.body
    const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    data.dishes.push(newdish)
    fs.writeFileSync("./db.json",JSON.stringify(data,null,2))
    res.status(201).json({msg:"Dish added successfully"})
})
app.get("/dishes",(req,res)=>{
    const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    res.status(200).json(data.dishes)
})
app.get("/dishes/get", (req, res) => {
  const reqname = req.query.name;
 console.log("Received query name:", reqname);
  if (!reqname) {
    return res.status(404).json({ msg: "No dishes found" });
  }
  const data = JSON.parse(fs.readFileSync("./db.json", "utf-8"));
  const name = data.dishes.filter(dish =>
    dish.name.toLowerCase().includes(reqname.toLowerCase())
  );
  return res.status(200).json(name);
});

app.get("/dishes/:id",(req,res)=>{
    const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    const id=req.params.id
    const dish=data.dishes.find(dis=>dis.id==id)
    if(dish){
    res.status(200).json(dish)
    }else{
        res.status(404).json({msg:"404 Not Found"})
    }   
})
app.put("/dishes/:id",(req,res)=>{
    const data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    const id=req.params.id
    const index=data.dishes.findIndex(dis=>dis.id==id)
    if(index!==-1){
    data.dishes[index]={...data.dishes[index],...req.body}
    fs.writeFileSync("./db.json",JSON.stringify(data,null,2))
    res.status(200).json({msg:"Dish Updated Successfully"})
    }else{
        res.status(404).json({msg:"404 Not Found"})
    }
})
app.delete("/dishes/:id",(req,res)=>{
    let data=JSON.parse(fs.readFileSync("./db.json","utf-8"))
    let id=req.params.id    
    let index=data.dishes.findIndex(dis=>dis.id==id)
    if(index!==-1){
        data.dishes.splice(index,1)
        fs.writeFileSync("./db.json",JSON.stringify(data,null,2))
        res.status(200).json({msg:"Dish deleted successfully"})
    }else{
        res.status(404).json({msg:"Dish not found"})
    }
})

app.listen("4000",()=>{
    console.log("Server is Started at Port 4000")
})