# Deployment Guide

## Prerequisites

- Node.js (v16+)
- PostgreSQL
- AWS Account (S3 Bucket, IAM User with S3 access)

## Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/jobportal
JWT_SECRET=your_jwt_secret
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=your_bucket_name
```

## Local Development

1.  **Backend Setup**:
    ```bash
    cd server
    npm install
    npm start
    ```

2.  **Frontend Setup**:
    ```bash
    cd client
    npm install
    npm start
    ```

## AWS Deployment

### Database (RDS)
1.  Create a PostgreSQL instance on RDS.
2.  Update `DATABASE_URL` in your production `.env`.

### Backend (EC2)
1.  Launch an EC2 instance.
2.  Install Node.js and Git.
3.  Clone the repo and run the server.
4.  Use PM2 to keep the process running.
5.  Configure Security Groups to allow traffic on port 5000 (or use Nginx reverse proxy).

### Frontend (S3 + CloudFront)
1.  Build the React app: `npm run build`.
2.  Upload `dist` (or `build`) folder to an S3 bucket configured for static hosting.
3.  (Optional) Set up CloudFront for HTTPS and caching.
