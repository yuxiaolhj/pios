# @pios/database

This package owns PostgreSQL migrations and database-level invariants for PIOS.

The first migration supports the MVP Survey → Package Version → Freeze vertical slice:

- Customer Workspace and Project scope;
- Location and Carrier;
- Survey Activity and Visit;
- Package and immutable Package Version;
- Freeze record.

Database credentials are supplied through environment variables. No credentials are committed.
