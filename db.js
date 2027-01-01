const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient(
    process.env.IS_OFFLINE === "true"
        ? {
            endpoint: "http://localhost:8000",
            region: "eu-west-1",
            credentials: {
                accessKeyId: "local",
                secretAccessKey: "local"
            }
        }
        : {}
);

const db = DynamoDBDocumentClient.from(client);

module.exports = db;