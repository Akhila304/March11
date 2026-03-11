const fs=require("fs");
//creating  file
fs.writeFileSync("data.txt","file created");

// //read file
// // const data = fs.readFileSync("data.txt","utf-8");
// // console.log(data);

// //update the data

// fs.appendFileSync("newfile.txt","\nnodejs is a javascript runtime environment");

// //renaming the file
// // fs.renameSync("data.txt","newfile.txt");

// //create new folder
// fs.mkdirSync("NEWFOLDER");

//Deleting a file
fs.unlinkSync("newfile.txt");
