import stream from "stream";
import fs from "fs";

const readeStream = new fs.createReadStream("./file.txt", {
  encoding: "utf-8",
});

const transformStream = new stream.Transform({
  transform(chunk, encoding, callback) {
    this.push(chunk.toString().toUpperCase());
    callback();
  },
});
const writableStream = fs.createWriteStream("output.txt");
readeStream
  .pipe(transformStream)
  .pipe(writableStream)
  .on("finish", () => {
    console.log("data transaction is completed");
  })
  .on("error", (err) => {
    console.log(err);
  });
