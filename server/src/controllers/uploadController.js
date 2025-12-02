const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const dotenv = require('dotenv');

dotenv.config();

const s3Client = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
});

const getPresignedUrl = async (req, res) => {
    const { fileName, fileType } = req.body;
    const userId = req.user.id;

    const key = `resumes/${userId}/${Date.now()}-${fileName}`;

    const command = new PutObjectCommand({
        Bucket: process.env.AWS_BUCKET_NAME,
        Key: key,
        ContentType: fileType,
    });

    try {
        const url = await getSignedUrl(s3Client, command, { expiresIn: 300 });
        res.json({ url, key });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error generating presigned URL' });
    }
};

module.exports = { getPresignedUrl };
