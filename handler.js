const db = require("./db");
const { randomUUID } = require("node:crypto");

const {
    PutCommand,
    ScanCommand,
    GetCommand,
    UpdateCommand,
    DeleteCommand
} = require("@aws-sdk/lib-dynamodb");

const TableName = process.env.TABLE_NAME;

function response(statusCode, data) {
    return {
        statusCode,
        body: JSON.stringify(data)
    };
}

// CREATE employee
async function createEmployee(event) {
    const { name, email, department } = JSON.parse(event.body || "{}");

    if (!name || !email || !department) {
        return response(400, { message: "All fields are required" });
    }

    const employee = {
        id: randomUUID(),
        name,
        email,
        department
    };

    await db.send(new PutCommand({
        TableName,
        Item: employee
    }));

    return response(201, employee);
}

// READ employees
async function readEmployees(event) {
    const id = event.pathParameters?.id;

    if (id) {
        const result = await db.send(new GetCommand({
            TableName,
            Key: { id }
        }));

        if (!result.Item) {
            return response(404, { message: "Employee not found" });
        }

        return response(200, result.Item);
    }

    const result = await db.send(new ScanCommand({
        TableName
    }));

    return response(200, result.Items || []);
}

// UPDATE employee
async function updateEmployee(event) {
    const id = event.pathParameters?.id;
    const { name, email, department } = JSON.parse(event.body || "{}");

    if (!id || !name || !email || !department) {
        return response(400, { message: "All fields are required" });
    }

    const result = await db.send(new UpdateCommand({
        TableName,
        Key: { id },
        UpdateExpression: "SET #n = :n, email = :e, department = :d",
        ExpressionAttributeNames: {
            "#n": "name"
        },
        ExpressionAttributeValues: {
            ":n": name,
            ":e": email,
            ":d": department
        },
        ConditionExpression: "attribute_exists(id)",
        ReturnValues: "ALL_NEW"
    }));

    return response(200, result.Attributes);
}

// DELETE employee
async function deleteEmployee(event) {
    const id = event.pathParameters?.id;

    if (!id) {
        return response(400, { message: "Employee ID is required" });
    }

    await db.send(new DeleteCommand({
        TableName,
        Key: { id },
        ConditionExpression: "attribute_exists(id)"
    }));

    return response(200, { message: "Employee deleted successfully" });
}

// Main Lambda handler
exports.handler = async (event = {}) => {
    try {
        switch (event.httpMethod) {
            case "POST":
                return await createEmployee(event);
            case "GET":
                return await readEmployees(event);
            case "PUT":
                return await updateEmployee(event);
            case "DELETE":
                return await deleteEmployee(event);
            default:
                return response(405, { message: "Method not allowed" });
        }
    } catch (error) {
        if (error instanceof SyntaxError) {
            return response(400, { message: "Invalid JSON" });
        }

        if (error.name === "ConditionalCheckFailedException") {
            return response(404, { message: "Employee not found" });
        }

        console.error(error);
        return response(500, { message: "Internal server error" });
    }
};