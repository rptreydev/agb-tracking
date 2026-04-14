# AGB Tracking — Project Rules

GPS tracking backend for AGB fleet management. NestJS + Mongoose + MongoDB Atlas.

## Session Tracking (MANDATORY)

Inherit from global rules. Additionally:

### Session Start
1. Read `memory/active-context.md` — branch, active scratchpad, pending work
2. Read active scratchpad for detailed task state
3. Create tasks from pending items
4. If `active-context.md` does not exist, create it

### During Session
- Update scratchpad IMMEDIATELY after each completed task
- Track: completed items, decisions, blockers, files modified

### Session End
- Sync scratchpad with actual state
- Update `memory/active-context.md`

## Project Stack

| Layer         | Technology                          |
|---------------|-------------------------------------|
| Backend       | NestJS 10+, TypeScript              |
| ODM           | Mongoose (@nestjs/mongoose)         |
| Database      | MongoDB Atlas (cloud)               |
| Real-time     | WebSockets (Socket.IO)              |
| TCP/UDP       | Raw TCP server for GPS protocols    |
| Auth          | JWT + API Keys                      |
| Queue         | Bull (background jobs)              |
| Package mgr   | npm                                 |

## Architecture Principles

- **Feature modules** — one module per domain (devices, vehicles, positions, geofences, alerts)
- **SRP services** — split complex services into focused sub-services
- **Repository pattern** — abstract DB logic via Mongoose models/repositories
- **Event-driven** — EventEmitter2 for decoupling TCP ingest → WS broadcast
- **SOLID** — mandatory, no exceptions

## GPS Protocol Rules

- Each protocol (Teltonika, Concox, etc.) gets its OWN parser class
- Parser implements `IGpsProtocol` interface — never inline parsing in TCP handler
- Protocol parsers are stateless pure functions where possible
- Raw packets must be logged before parsing (debug aid)

## Code Standards (inherited + additions)

- **English only** — all code, comments, commits, UI text
- **Separate files** — NEVER inline HTML/templates
- **DTOs** — class-validator on every controller input
- **Guards** — `@UseGuards(JwtAuthGuard, RolesGuard)` on all endpoints
- **GeoJSON for coordinates** — use `{ type: 'Point', coordinates: [lng, lat] }` with `2dsphere` index — NEVER plain floats
- **Soft deletes** — `deletedAt: Date` field on all schemas — NEVER hard delete
- **Timestamps** — `{ timestamps: true }` on all Mongoose schemas

## Git Rules (inherited)

- NEVER commit until explicitly asked
- NEVER include `Co-Authored-By: Claude`
- NEVER use `git add -A` or `git add .`
- Commit style: `type(scope): description`

## TDD

- Write tests for **services and bug fixes only**
- Test framework: **Jest**
- Mock TCP connections and GPS device input

## Zero Tolerance Rules

- **NEVER generate an installer** without explicit request
- **NEVER store coordinates as plain floats** — always GeoJSON Point with 2dsphere index
- **NEVER parse GPS packets inline** — always a dedicated parser class
