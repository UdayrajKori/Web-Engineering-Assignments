# Assignment 2.3 -- Part E: Short Answers

## Question 1

**Why is the access token short-lived (15 minutes) while the refresh
token lasts 7 days? What does refresh-token rotation with reuse
detection protect against?**

An access token is short-lived to reduce security risks if someone
steals it. It expires after 15 minutes, so it cannot be used for a long
time. A refresh token lasts 7 days so users do not need to log in again
frequently. Refresh-token rotation gives a new refresh token whenever
the old one is used, and reuse detection helps identify stolen or reused
tokens.

## Question 2

**Why is the refresh token stored in an `httpOnly`, `SameSite=Strict`
cookie instead of `localStorage`?**

An `httpOnly` cookie cannot be read by JavaScript, which helps protect
the refresh token if a website has a cross-site scripting (XSS) attack.
The `SameSite=Strict` setting helps prevent the browser from sending the
cookie with requests from other websites. `localStorage` can be accessed
by JavaScript, so a stolen script could read the token.

## Question 3

**Explain the purpose of `state` and PKCE in GitHub login.**

The `state` value helps protect the login process against cross-site
request forgery (CSRF). The application creates it before sending the
user to GitHub and checks it when GitHub redirects back. PKCE adds
another security check by using a code verifier and code challenge,
helping ensure that only the application that started the login can
exchange the authorization code for tokens.

## Question 4

**Give one RBAC rule and one ABAC rule. Why cannot the second rule be
expressed with roles alone?**

An RBAC rule could be: only users with the `admin` role can list all
users. An ABAC rule could be: a customer can view their own profile but
cannot view another customer's profile. The ABAC rule depends on the
relationship between the logged-in user and the requested profile, not
only on the user's role. Therefore, roles alone cannot express this rule
accurately.
