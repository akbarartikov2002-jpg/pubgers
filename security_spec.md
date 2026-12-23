# Security Specification — Reyhan Cake

## 1. Data Invariants
1. **Owner-Only Mutations**: Only the verified bakery owner (`akbar.artikov2002@gmail.com` with `email_verified == true`, or an UID listed in `/admins/{uid}`) may create, update, or delete `/menuItems/{itemId}` or write `/settings/menuMeta`.
2. **Public Catalog with Zero PII**: `/menuItems/{itemId}` contains only product fields (`name`, `category`, `price`, `description`, `image`, `ownerId`, `createdAt`, `updatedAt`) and never exposes customer or owner email/phone/address PII.
3. **Immutable Audit Fields & Server Timestamps**: `ownerId` and `createdAt` cannot change after document creation; `createdAt` and `updatedAt` must equal `request.time`.
4. **Strict Payload & Path Validation**: All document IDs match `^[a-zA-Z0-9_-]+$` (`<= 128` chars), `keys().hasOnly(...)` blocks shadow fields, and every string has strict `.size()` bounds.

## 2. Adversarial Payloads ("Dirty Dozen")
1. Unauthenticated `create` on `/menuItems/test1` -> `PERMISSION_DENIED`
2. Non-owner signed-in user (`other@example.com`, `email_verified: true`) `create` on `/menuItems/test2` -> `PERMISSION_DENIED`
3. Email spoofing (`akbar.artikov2002@gmail.com` with `email_verified: false`) `create` on `/menuItems/test3` -> `PERMISSION_DENIED`
4. Shadow field injection (`isFeatured: true`) on `/menuItems/test4` -> `PERMISSION_DENIED`
5. Identity spoofing (`ownerId != request.auth.uid`) on `create` -> `PERMISSION_DENIED`
6. Client-forged `createdAt` (`!= request.time`) on `create` -> `PERMISSION_DENIED`
7. Mutating `ownerId` or `createdAt` on `update` -> `PERMISSION_DENIED`
8. Invalid category (`"Beverages"`) on `create` or `update` -> `PERMISSION_DENIED`
9. Negative price (`-5000`) or non-numeric price (`"free"`) -> `PERMISSION_DENIED`
10. Oversized image/string (`> 200000` chars) or oversized ID (`> 128` chars) -> `PERMISSION_DENIED`
11. Non-owner `delete` on `/menuItems/test1` -> `PERMISSION_DENIED`
12. Client `create` / `update` / `list` on `/admins/{uid}` -> `PERMISSION_DENIED`
