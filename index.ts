// Code that writes random data to a file at set interval
import fs from "fs";
import path from "path";

const generateRandomData = (length: number) => {
    const chars = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`;
    let str = '';
    for(let i=0;i<length;i++){
        str+= chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return str;
}

// Write random data to filePath
const writeRandomDataToFile = (filePath: string, dataLength: number) => {
    const data = generateRandomData(dataLength);
    fs.writeFile(filePath,data,(err)=>{
        if(err){
            console.error(`Error writing to file`,err)
        }
        else{
            console.log(`Writing data to file`,filePath)
        }
    })
}

const filePath = path.join(__dirname,"/generated/randomData.txt");
const dataLength = 100;

setInterval(()=>{
    writeRandomDataToFile(filePath,dataLength);
},1000);

console.log("Writing data to file at every 1s");