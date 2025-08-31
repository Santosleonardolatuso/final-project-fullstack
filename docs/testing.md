# Testing Scenarios

## Auth
- Register success → 201
- Register existing email → 409
- Login success → 200 + token
- Login wrong password → 401

## Products
- GET /api/products without token → 401
- GET /api/products with token → 200 list
- POST create with missing fields → 400
- POST create valid → 201 item
- PUT update non-owned item → 404
- DELETE remove → 200 { ok: true }

Tip: Keep screenshots of Postman/curl results for the report.
