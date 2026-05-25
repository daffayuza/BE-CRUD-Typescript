# User API Spec

## Register User

Endpoint : POST /api/users

Request body :

```json
{
    "username": "daffa",        
    "password": "rahasia",
    "name": "Daffa Yuza",
}
```

Response body (Success) : 

```json
{
    "data": {
        "username": "daffa",
        "name": "Daffa Yuza",
    }
}
```

Response body (Failed) : 

```json
{
    "errors": "Username must not blank, ..." 
}
```

## Login User

Endpoint : POST /api/users/login

Request body :

```json
{
    "username": "daffa",        
    "password": "rahasia",
}
```

Response body (Success) : 

```json
{
    "data": {
        "username": "daffa",
        "name": "Daffa Yuza",
        "token": "uuid",
    }
}
```

Response body (Failed) : 

```json
{
    "errors": "Username or password wrong, ..." 
}
```

## Get User

Endpoint : GET /api/users/current

Request Header :
- X-API-TOKEN : token

Response body (Success) : 

```json
{
    "data": {
        "username": "daffa",
        "name": "Daffa Yuza",
    }
}
```

Response body (Failed) : 

```json
{
    "errors": "Unauthorized, ..." 
}
```

## Update User

Endpoint : PATCH /api/users/current

Request Header :
- X-API-TOKEN : token

Request body :

```json
{
    "password": "rahasia", //tidak wajib
    "name": "Daffa Yuza",  // tidak wajib       
}
```

Response body (Success) : 

```json
{
    "data": {
        "username": "daffa",
        "name": "Daffa Yuza",
    }
}
```

Response body (Failed) : 

```json
{
    "errors": "Unauthorized, ..." 
}
```

## Logout User

Endpoint : DELETE /api/users/current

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
    "errors": "Unauthorized, ..." 
}
```