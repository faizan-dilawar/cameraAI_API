import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Camera_AI API",
      version: "1.0.0",
      description: "Simple API documentation using Swagger",
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
    servers: [
      {
        url: "http://localhost:8888",
      },
    ],
  },
  apis: ["./src/modules/**/*.ts"],
};

export const specs = swaggerJsdoc(options);
