# Project Structure

This file maintains an up-to-date list of project files and structure.

## File Structure

- 📁 `.vscode/`
- 📁 `EsercizioNode/`
  - 📁 `EsercizioNode\Esercizio/`
    - 📁 `EsercizioNode\Esercizio\rubrica-api/`
      - 📁 `EsercizioNode\Esercizio\rubrica-api\.vscode/`
        - 📄 `EsercizioNode\Esercizio\rubrica-api\.vscode\project-structure.md` (Markdown)
      - 📁 `EsercizioNode\Esercizio\rubrica-api\src/`
        - 📁 `EsercizioNode\Esercizio\rubrica-api\src\config/`
          - 📄 `EsercizioNode\Esercizio\rubrica-api\src\config\db.js` (JavaScript)
            - *Imports:* `mongoose`
            - *Exports:* `module.exports`
        - 📁 `EsercizioNode\Esercizio\rubrica-api\src\controllers/`
          - 📄 `EsercizioNode\Esercizio\rubrica-api\src\controllers\contact.controller.js` (JavaScript)
            - *Imports:* `../services/contact.service`
            - *Exports:* `module.exports`
        - 📁 `EsercizioNode\Esercizio\rubrica-api\src\middleware/`
          - 📄 `EsercizioNode\Esercizio\rubrica-api\src\middleware\errorHandler.js` (JavaScript)
            - *Exports:* `module.exports`
          - 📄 `EsercizioNode\Esercizio\rubrica-api\src\middleware\logger.js` (JavaScript)
            - *Exports:* `module.exports`
          - 📄 `EsercizioNode\Esercizio\rubrica-api\src\middleware\validateObjectId.js` (JavaScript)
            - *Imports:* `mongoose`
            - *Exports:* `module.exports`
        - 📁 `EsercizioNode\Esercizio\rubrica-api\src\models/`
          - 📄 `EsercizioNode\Esercizio\rubrica-api\src\models\contact.model.js` (JavaScript)
            - *Imports:* `mongoose`
            - *Exports:* `module.exports`
        - 📁 `EsercizioNode\Esercizio\rubrica-api\src\routes/`
          - 📄 `EsercizioNode\Esercizio\rubrica-api\src\routes\contact.routes.js` (JavaScript)
            - *Imports:* `express`, `../controllers/contact.controller`, `../middleware/validateObjectId`
            - *Exports:* `module.exports`
            - *Routes Provided:* `POST /`, `GET /`, `GET /:id`, `PUT /:id`, `DELETE /:id`
        - 📁 `EsercizioNode\Esercizio\rubrica-api\src\services/`
          - 📄 `EsercizioNode\Esercizio\rubrica-api\src\services\contact.service.js` (JavaScript)
            - *Imports:* `../models/contact.model`
            - *Exports:* `module.exports`
        - 📄 `EsercizioNode\Esercizio\rubrica-api\src\app.js` (JavaScript)
          - *Imports:* `express`, `./middleware/logger`, `./middleware/errorHandler`, `./routes/contact.routes`
          - *Exports:* `module.exports`
        - 📄 `EsercizioNode\Esercizio\rubrica-api\src\server.js` (JavaScript)
          - *Imports:* `./app`, `./config/db`
      - 📄 `EsercizioNode\Esercizio\rubrica-api\.env` (Unknown)
      - 📄 `EsercizioNode\Esercizio\rubrica-api\package-lock.json` (JSON)
      - 📄 `EsercizioNode\Esercizio\rubrica-api\package.json` (JSON)

---
Last updated: 2025-10-27T10:07:47.620Z
