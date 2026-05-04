import request from "supertest";
import AppDataSource from "../config/data-source.js";
import app from "../app.js";

describe("POST /users Integration Test", () => {
  // 1. Connect to the database before running tests
  beforeAll(async () => {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }
  });

  // 2. Close connection after tests are done
  afterAll(async () => {
    if (AppDataSource.isInitialized) {
      await AppDataSource.destroy();
    }
  });

  // 3. Clean up the database after each test so it stays fresh
  afterEach(async () => {
    const userRepository = AppDataSource.getRepository("User");
    await userRepository.createQueryBuilder()
      .delete()
      .from("User")
      .execute();
  });

  it("should create a user and save it in the database", async () => {
    const testUser = {
      name: "Assignment User",
      email: "test@example.com",
      password: "password123",
      age: 20
    };

    // Hit the API
    const response = await request(app)
      .post("/users")
      .send(testUser);

    // Check the response status
    expect(response.status).toBe(201);
    
    // Check if it's actually in the database
    const userRepository = AppDataSource.getRepository("User");
    const userInDb = await userRepository.findOneBy({ email: testUser.email });
    
    expect(userInDb).not.toBeNull();
    expect(userInDb.name).toBe(testUser.name);
  });
});