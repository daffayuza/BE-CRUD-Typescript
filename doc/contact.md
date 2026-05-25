# Contact API Spec

## Create Contact

Endpoint : POST /api/contacts

Request Header :

- X-API-TOKEN : token

Request body :

```json
{
  "first_name": "Daffa",
  "last_name": "Yuza",
  "email": "daffa@gmail.com",
  "phone": "08123123213"
}
```

Response body (Success) :

```json
{
  "data": {
    "id": 1,
    "first_name": "Daffa",
    "last_name": "Yuza",
    "email": "daffa@gmail.com",
    "phone": "08123123213"
  }
}
```

Response body (Failed) :

```json
{
  "errors": "First_name must not blank, ..."
}
```

## Get Contact

Endpoint : GET /api/contacts/:id

Request Header :

- X-API-TOKEN : token

Response body (Success) :

```json
{
  "data": {
    "id": 1,
    "first_name": "Daffa",
    "last_name": "Yuza",
    "email": "daffa@gmail.com",
    "phone": "08123123213"
  }
}
```

Response body (Failed) :

```json
{
  "errors": "Contact is not found ..."
}
```

## Update Contact

Endpoint : PATCH /api/contacts/:id

Request Header :

- X-API-TOKEN : token

Request body :

```json
{
  "first_name": "Daffa",
  "last_name": "Yuza",
  "email": "daffa@gmail.com",
  "phone": "08123123213"
}
```

Response body (Success) :

```json
{
  "data": {
    "id": 1,
    "first_name": "Daffa",
    "last_name": "Yuza",
    "email": "daffa@gmail.com",
    "phone": "08123123213"
  }
}
```

Response body (Failed) :

```json
{
  "errors": "Contact is not found ..."
}
```

## Remove Contact

Endpoint : DELETE /api/contacts/:id

Request Header :

- X-API-TOKEN : token

Response body (Success) :

```json
{
  "data": "OK"
}
```

Response body (Failed) :

```json
{
  "errors": "Contact is not found ..."
}
```

## Search Contact

Endpoint : GET /api/contacts

Query Parameter :

- name : string, contact first_name or contact last_name, optional
- phone : string, contact phone, optional
- email : string, contact email, optional
- page : number, default 1
- size : number, default 10

Request Header :

- X-API-TOKEN : token

Response body (Success) :

```json
{
  "data": [
    {
      "id": 1,
      "first_name": "Daffa",
      "last_name": "Yuza",
      "email": "daffa@gmail.com",
      "phone": "08123123213"
    },
    {
      "id": 2,
      "first_name": "Daffa",
      "last_name": "Yuza",
      "email": "daffa@gmail.com",
      "phone": "08123123213"
    }
  ],
  "paging": {
    "current_page": 1,
    "total_page": 10,
    "size": 10
  }
}
```

Response body (Failed) :

```json
{
  "errors": "Unauthorized"
}
```
