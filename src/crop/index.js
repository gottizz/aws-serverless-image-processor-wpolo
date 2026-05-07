const { S3Client, GetObjectCommand, PutObjectCommand } = require("@aws-sdk/client-s3");
const sharp = require("sharp");

const s3Client = new S3Client({});

exports.handler = async (event) => {
  for (const record of event.Records) {
    const sqsBody = JSON.parse(record.body);
    
    if (!sqsBody.Records) continue;

    for (const s3Event of sqsBody.Records) {
      const bucket = s3Event.s3.bucket.name;
      const key = decodeURIComponent(s3Event.s3.object.key.replace(/\+/g, " "));

      try {
        const getObjectResponse = await s3Client.send(new GetObjectCommand({
          Bucket: bucket,
          Key: key
        }));

        const streamToBuffer = (stream) =>
          new Promise((resolve, reject) => {
            const chunks = [];
            stream.on("data", (chunk) => chunks.push(chunk));
            stream.on("error", reject);
            stream.on("end", () => resolve(Buffer.concat(chunks)));
          });

        const imageBuffer = await streamToBuffer(getObjectResponse.Body);

        const svgCircle = `
          <svg width="40" height="40">
            <circle cx="20" cy="20" r="20" fill="white"/>
          </svg>
        `;

        const croppedBuffer = await sharp(imageBuffer)
          .resize(40, 40, { fit: 'cover' })
          .composite([{ input: Buffer.from(svgCircle), blend: 'dest-in' }])
          .png()
          .toBuffer();

        const newKey = key.replace(process.env.UPLOAD_PREFIX, process.env.PROCESSED_PREFIX).replace(/\.[^/.]+$/, "") + "_circular.png";

        await s3Client.send(new PutObjectCommand({
          Bucket: bucket,
          Key: newKey,
          Body: croppedBuffer,
          ContentType: "image/png"
        }));

      } catch (error) {
        console.error(`Error processing ${key}:`, error);
        throw error; 
      }
    }
  }
};