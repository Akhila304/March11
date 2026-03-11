const http=require("http");
const server=http.createServer((req,res)=>{
    res.write("WELCOME TO NODEJS");
    res.end();
});
server.listen(3000,()=>{
    console.log("Server is running in http://localhost:3000");
})