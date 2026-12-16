# Assignment 2.2: Middleware & Dependency Injection

## 1. What happens if a middleware never calls `next()` and never sends a response? What would a form-encoded `POST /api/v1/users` return if `requireJson` were registered after `app.use('/api/v1/users', ...)`, and why?

**Answer:**

If middleware never calls `next()` and never sends a response, the
request will keep waiting until the client gets a timeout. If
`requireJson` is registered after the users route, a form-encoded POST
request will reach the route before the middleware checks its content
type. The JSON body parser will not parse the form data, so the
validation middleware may return a **400 Bad Request** instead of **415
Unsupported Media Type**. This happens because middleware runs in the
order in which it is registered.

## 2. Explain Dependency Injection in your own words, using your `container.js` as the example.

**Answer:**

Dependency Injection means providing required objects from outside
instead of creating them inside a class. In our project, `container.js`
creates the repository, service, and controller. It passes the service
to the controller through its constructor. This makes the application
easier to test, maintain, and modify.

## 3. Name two tests in Part C that could not be written with the Assignment 2.1 code, and explain why.

**Answer:**

First, the controller unit test that injects a fake service could not be
properly written because the Assignment 2.1 controller created its own
service and repository. Second, the integration test that replaces the
real service with a fake service was not possible because the
application did not support dependency injection. Assignment 2.2 makes
both tests possible by passing dependencies from the container.
