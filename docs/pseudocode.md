# Pseudocode (Login & CRUD)

## Login
```text
FUNCTION login(email, password):
  user = findUserByEmail(email)
  IF user IS NULL:
    RETURN "Invalid credentials"
  ENDIF
  IF bcryptCompare(password, user.passwordHash) IS FALSE:
    RETURN "Invalid credentials"
  ENDIF
  token = jwtSign({ id: user.id, email: user.email }, SECRET, 1 day)
  RETURN token
```

## Create Product
```text
FUNCTION createProduct(name, price, description, currentUserId):
  IF name IS EMPTY OR price IS NULL:
    RETURN "Bad Request"
  ENDIF
  product = new Product({ name, price, description, userId: currentUserId })
  save(product)
  RETURN product
```

## Update Product
```text
FUNCTION updateProduct(id, patch, currentUserId):
  product = findById(id)
  IF product IS NULL OR product.userId != currentUserId:
    RETURN "Not found"
  ENDIF
  product.name = patch.name OR product.name
  product.price = patch.price OR product.price
  product.description = patch.description OR product.description
  save(product)
  RETURN product
```

## Delete Product
```text
FUNCTION deleteProduct(id, currentUserId):
  product = findById(id)
  IF product IS NULL OR product.userId != currentUserId:
    RETURN "Not found"
  ENDIF
  delete(product)
  RETURN { ok: true }
```
