jest.mock("../db", () => ({
    send: jest.fn()
}));

const db = require("../db");
const { handler } = require("../handler");

const employee = {
    id: "101",
    name: "Sri Lakshmi",
    email: "sri@example.com",
    department: "Engineering"
};

beforeEach(() => {
    jest.resetAllMocks();
});

describe("Employee CRUD Lambda", () => {

    test("Create employee successfully", async () => {
        db.send.mockResolvedValue({});

        const result = await handler({
            httpMethod: "POST",
            body: JSON.stringify(employee)
        });

        expect(result.statusCode).toBe(201);
        expect(JSON.parse(result.body).name).toBe(employee.name);
    });

    test("Create employee with missing fields", async () => {
        const result = await handler({
            httpMethod: "POST",
            body: JSON.stringify({})
        });

        expect(result.statusCode).toBe(400);
    });

    test("Read all employees", async () => {
        db.send.mockResolvedValue({ Items: [employee] });

        const result = await handler({
            httpMethod: "GET"
        });

        expect(result.statusCode).toBe(200);
        expect(JSON.parse(result.body)).toEqual([employee]);
    });

    test("Read employee by ID", async () => {
        db.send.mockResolvedValue({ Item: employee });

        const result = await handler({
            httpMethod: "GET",
            pathParameters: { id: "101" }
        });

        expect(result.statusCode).toBe(200);
        expect(JSON.parse(result.body)).toEqual(employee);
    });

    test("Read nonexistent employee", async () => {
        db.send.mockResolvedValue({});

        const result = await handler({
            httpMethod: "GET",
            pathParameters: { id: "999" }
        });

        expect(result.statusCode).toBe(404);
    });

    test("Update employee successfully", async () => {
        db.send.mockResolvedValue({ Attributes: employee });

        const result = await handler({
            httpMethod: "PUT",
            pathParameters: { id: "101" },
            body: JSON.stringify(employee)
        });

        expect(result.statusCode).toBe(200);
        expect(JSON.parse(result.body)).toEqual(employee);
    });

    test("Delete employee successfully", async () => {
        db.send.mockResolvedValue({});

        const result = await handler({
            httpMethod: "DELETE",
            pathParameters: { id: "101" }
        });

        expect(result.statusCode).toBe(200);
    });

    test("Delete nonexistent employee", async () => {
        db.send.mockRejectedValue({
            name: "ConditionalCheckFailedException"
        });

        const result = await handler({
            httpMethod: "DELETE",
            pathParameters: { id: "999" }
        });

        expect(result.statusCode).toBe(404);
    });

    test("Handle invalid JSON", async () => {
        const result = await handler({
            httpMethod: "POST",
            body: "invalid-json"
        });

        expect(result.statusCode).toBe(400);
    });

    test("Handle unsupported HTTP method", async () => {
        const result = await handler({
            httpMethod: "PATCH"
        });

        expect(result.statusCode).toBe(405);
    });
});