# Employee CRUD API using AWS Lambda

A serverless backend application for managing employee records using Node.js, AWS Lambda, API Gateway and DynamoDB.

## Technologies Used

- Node.js and JavaScript
- AWS Lambda
- Amazon API Gateway
- Amazon DynamoDB
- Serverless Framework
- Jest
- ESLint
- Postman

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /employees | Create employee |
| GET | /employees | Retrieve all employees |
| GET | /employees/{id} | Retrieve employee by ID |
| PUT | /employees/{id} | Update employee |
| DELETE | /employees/{id} | Delete employee |

## Local Setup

Install dependencies:

```bash
npm install
```

Start DynamoDB Local on port 8000 and create the `employee-crud-lambda-training-employees` table with `id` as the string partition key.

Start Serverless Offline:

```bash
npm run offline
```

Base URL: `http://localhost:3000/training`

## Testing

Run unit tests:

```bash
npm test
```

Run ESLint:

```bash
npm run lint
```

## Results

- Unit tests: 10/10 passed.
- ESLint: Passed without errors.
- All five API endpoints verified locally using Postman.
- Employee deletion verified with a 404 response.

## AWS Deployment

Deployment configuration is available in `serverless.yml`.

```bash
npm run deploy
```

AWS cloud deployment is pending approved AWS account access. The application has been successfully tested using Serverless Offline and DynamoDB Local.

## Author

Vundela Sri Lakshmi