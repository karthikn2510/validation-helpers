# @karthikn2510/validation-helpers

Lightweight and reusable **validation helpers** for JavaScript and TypeScript projects.  
Supports **CommonJS** (`require`) and **ES Modules** (`import`).

---

## ✨ Features

- ✅ Email validation  
- ✅ Phone number validation  
- ✅ URL validation  
- ✅ Password strength checks  
- ✅ Lightweight, no dependencies  
- ✅ Works with JS & TS  

---

## 📦 Installation

```bash
npm install @karthikn2510/validation-helpers

Usage

ES Modules

import { isEmail, isPhone, isPasswordStrong, isUrl } from '@karthikn2510/validation-helpers';

console.log(isEmail("test@example.com")); // true
console.log(isPhone("+1-555-123-4567"));  // true
console.log(isPasswordStrong("Passw0rd!")); // true
console.log(isUrl("https://example.com")); // true

CommonJS

const { isEmail, isPhone } = require('@karthikn2510/validation-helpers');

console.log(isEmail("hello@domain.com")); // true
console.log(isPhone("1234567890"));       // true


📂 Project Structure
pgsql
Copy
Edit
src/
 └── index.ts   # Validation functions
dist/           # Compiled output (after build)

🏗 Build
To build the package:

bash
Copy
Edit
npm run build

License
MIT © 2025 Karthikeyan Pitchaiya