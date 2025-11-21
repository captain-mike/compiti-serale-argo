# Project Structure

This file maintains an up-to-date list of project files and structure.

## File Structure

- 📁 `.vscode/`
- 📁 `src/`
  - 📁 `src\config/`
    - 📄 `src\config\db.js` (JavaScript)
      - *Imports:* `mongoose`
      - *Exports:* `module.exports`
  - 📁 `src\controllers/`
    - 📄 `src\controllers\contact.controller.js` (JavaScript)
      - *Imports:* `../services/contact.service`
      - *Exports:* `module.exports`
  - 📁 `src\middleware/`
    - 📄 `src\middleware\errorHandler.js` (JavaScript)
      - *Exports:* `module.exports`
    - 📄 `src\middleware\logger.js` (JavaScript)
      - *Exports:* `module.exports`
    - 📄 `src\middleware\validateObjectId.js` (JavaScript)
      - *Imports:* `mongoose`
      - *Exports:* `module.exports`
  - 📁 `src\models/`
    - 📄 `src\models\contact.model.js` (JavaScript)
      - *Imports:* `mongoose`
      - *Exports:* `module.exports`
  - 📁 `src\routes/`
    - 📄 `src\routes\contact.routes.js` (JavaScript)
      - *Imports:* `express`, `../controllers/contact.controller`, `../middleware/validateObjectId`
      - *Exports:* `module.exports`
      - *Routes Provided:* `POST /`, `GET /`, `GET /:id`, `PUT /:id`, `DELETE /:id`
  - 📁 `src\services/`
    - 📄 `src\services\contact.service.js` (JavaScript)
      - *Imports:* `../models/contact.model`
      - *Exports:* `module.exports`
  - 📄 `src\app.js` (JavaScript)
    - *Imports:* `express`, `./middleware/logger`, `./middleware/errorHandler`, `./routes/contact.routes`
    - *Exports:* `module.exports`
  - 📄 `src\server.js` (JavaScript)
    - *Imports:* `./app`, `./config/db`
- 📄 `.env` (Unknown)
- 📄 `package-lock.json` (JSON)
- 📄 `package.json` (JSON)

---
Last updated: 2025-10-05T08:45:57.664Z
