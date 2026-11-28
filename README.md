# Outpost Zero

Outpost Zero is a browser-based strategy game prototype focused on establishing beachheads, managing resources, and expanding territory from a single safe zone.

The application currently provides player authentication, a resource dashboard, and navigation for army, world map, and expedition areas. Several game systems are still being developed.

## Current features

- Laravel Breeze authentication and profile management
- Verified-user game routes
- Player resource records for gold, land, stone, wood, and iron
- Dashboard display for resource balances
- Placeholder pages for:
  - Army
  - World map
  - Expeditions
- Responsive React interface with dark mode support

## Technology

- Laravel 13
- PHP 8.3+
- React 19
- Inertia.js 2
- Vite 8
- Tailwind CSS
- SQLite or MySQL

## Requirements

- PHP 8.3 or newer
- Composer
- Node.js and npm
- One supported database

## Local setup

1. Install PHP and JavaScript dependencies:

   ```bash
   composer install
   npm install
   ```

2. Create the environment file:

   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. Configure the database. SQLite setup:

   ```bash
   touch database/database.sqlite
   ```

   Set these values in `.env`:

   ```dotenv
   DB_CONNECTION=sqlite
   DB_DATABASE=/absolute/path/to/game/database/database.sqlite
   ```

   Alternatively, configure `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` for MySQL.

4. Run migrations and optionally seed the test user:

   ```bash
   php artisan migrate
   php artisan db:seed
   ```

   The seeder creates `test@example.com` with the default factory password `password`.

5. Start the Laravel and Vite development servers:

   ```bash
   composer run dev
   ```

   The application will normally be available at `http://127.0.0.1:8000`.

To start the servers separately instead:

```bash
php artisan serve
npm run dev
```

## Testing

Run the test suite:

```bash
php artisan test
```

Run only the player resource controller tests:

```bash
php artisan test --filter=PlayerResourceControllerTest
```

## Building for production

```bash
npm run build
php artisan optimize
```

Configure `.env` and your web server for the production environment before exposing the application publicly.

## Development status

The army, world map, and expedition areas are currently interface placeholders. Core systems such as gameplay state, army units, map exploration, missions, and resource progression still need implementation.

## License

This project is open-sourced under the MIT license.
# Game
