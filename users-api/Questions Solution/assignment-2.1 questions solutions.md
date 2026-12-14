# Assignment 2.1: Layer Responsibilities and Design Questions

## 1. Explain the job of each layer (route, controller, service, repository) in your code.

-   **Route layer:** Defines the API URL and HTTP method, such as
    `GET /api/v1/users` or `POST /api/v1/users`.
-   **Controller layer:** Receives the request, gets data from `req`,
    calls the service, and sends the response.
-   **Service layer:** Contains the main business logic, such as
    checking duplicate emails, hashing passwords, and making sure the
    password hash is not returned.
-   **Repository layer:** Handles data storage and retrieval. In this
    assignment, it stores users in an in-memory `Map`.

## 2. Why does `UsersController` use arrow-function class fields instead of normal methods?

`UsersController` passes methods such as `controller.list` directly to
Express as callbacks. If normal class methods were used, the `this`
value could be lost when Express calls the method.

Arrow-function class fields keep `this` connected to the
`UsersController` object. Therefore, `this.usersService` can be accessed
correctly inside the methods.

## 3. Why might creating its own service make the controller hard to test?

The `UsersController` creates `UsersService` and `UsersRepository`
directly inside its constructor. This means a test cannot easily replace
them with fake or mock versions.

As a result, tests may depend on the real service and repository instead
of testing only the controller.

Assignment 2.2 fixes this by using **dependency injection**, which makes
it easier to provide mock dependencies during testing.
