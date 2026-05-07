const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const Busboy = require("busboy");
const { v4: uuidv4 } = require("uuid");

const s3Client = new S3Client({});

exports.handler = async (event) => {
  return new Promise((resolve, reject) => {
    const busboy = Busboy({
      headers: {
        "content-type": event.headers["content-type"] || event.headers["Content-Type"]
      }
    });

    let fileContent = null;
    let fileName = "";
    let mimeType = "";

    busboy.on("file", (name, file, info) => {
      fileName = info.filename;
      mimeType = info.mimeType;
      const chunks = [];
      file.on("data", (data) => chunks.push(data));
      file.on("end", () => {
        fileContent = Buffer.concat(chunks);
      });
    });

    busboy.on("finish", async () => {
      if (!fileContent) {
        return resolve({ statusCode: 400, body: "No file uploaded" });
      }

      const fileExtension = fileName.split('.').pop();
      const uniqueFileName = `${process.env.UPLOAD_PREFIX}${uuidv4()}.${fileExtension}`;

      try {
        await s3Client.send(new PutObjectCommand({
          Bucket: process.env.S3_BUCKET,
          Key: uniqueFileName,
          Body: fileContent,
          ContentType: mimeType
        }));

        resolve({
          statusCode: 200,
          body: JSON.stringify({ message: "Upload successful", file: uniqueFileName })
        });
      } catch (error) {
        resolve({ statusCode: 500, body: JSON.stringify({ error: error.message }) });
      }
    });

    busboy.write(Buffer.from(event.body, event.isBase64Encoded ? "base64" : "utf8"));
    busboy.end();
  });
};