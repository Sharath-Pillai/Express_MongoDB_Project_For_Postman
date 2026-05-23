# Postman Testing Guide

1. Register Admin

## Endpoint

- Method: `POST`
- URL: `http://localhost:3000/register`

## Requirements

Before sending the request, make sure:

- Your local backend is running on `localhost:3000`
- You have a valid username and password
- The API supports `raw json` for admin creation

2. Login Admin

## Endpoint

- Method: `POST`
- URL: `http://localhost:3000/login`

## Requirements

Before sending the request, make sure:

- Your local backend is running on `localhost:3000`
- You have a valid username and password
- The API supports `raw json` for admin login
- Then login the admin with this same username and password, it will return token and it need to use in below user operations like creation,get all user,get individual user with ID,update individual user with ID, delete individual user with ID .

3. Create/register user with help of above token

## Endpoint

- Method: `POST`
- URL: `http://localhost:3000/users/`

## Requirements

Before sending the request, make sure:

- Your local backend is running on `localhost:3000`
- You have a valid Bearer token
- The API supports `form-data` for user creation

## Headers

Add this header:

- `Authorization: Bearer <your_token>`

## Body

Go to `Body` -> `form-data` and add these fields:

- `photo` → File (optional)
- `username` → Text
- `name` → Text
- `email` → Text

## Example Test Data

- `username`: `john`
- `name`: `john`
- `email`: `john@gmail.com`

## How to Test

1. Open the request in Postman.
2. Set method to `POST`.
3. Enter the URL: `http://localhost:3000/users/`
4. Add the `Authorization` header with a valid Bearer token.
5. In the body, choose `form-data`.
6. Fill in the required fields and optionally attach a file for `photo`.
7. Click `Send`.

## Expected Success Response

You should get:

- Status: `201 Created`
- A JSON response similar to:

```json
{
  "name": "john",
  "username": "john",
  "email": "john@gmail.com",
  "photo": null,
  "_id": "some_id",
  "createdAt": "timestamp",
  "updatedAt": "timestamp",
  "__v": 0
}

4) Get all user with help of above token

## Endpoint
- Method: `GET`
- URL: `http://localhost:3000/users/`

## Requirements
Before sending the request, make sure:
- Your local backend is running on `localhost:3000`
- You have a valid Bearer token


## Headers
Add this header:

- `Authorization: Bearer <your_token>`

will get the all user json file.

5) Get individual user with help of above token

## Endpoint
- Method: `GET`
- URL: `http://localhost:3000/users/ID number`

## Requirements
Before sending the request, make sure:
- Your local backend is running on `localhost:3000`
- You have a valid Bearer token


## Headers
Add this header:

- `Authorization: Bearer <your_token>`

will get the individual user json file.

6) Get individual user update with help of above token

## Endpoint
- Method: `PUT`
- URL: `http://localhost:3000/users/ID number`

## Requirements
Before sending the request, make sure:
- Your local backend is running on `localhost:3000`
- You have a valid Bearer token
- new form data for editing


## Headers
Add this header:

- `Authorization: Bearer <your_token>`

will get the individual updated user json file.


7) Get individual user delete with help of above token

## Endpoint
- Method: `DELETE`
- URL: `http://localhost:3000/users/ID number`

## Requirements
Before sending the request, make sure:
- Your local backend is running on `localhost:3000`
- You have a valid Bearer token


## Headers
Add this header:

- `Authorization: Bearer <your_token>`

will get user delete successfully user json response.
```
