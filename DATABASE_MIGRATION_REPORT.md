# Database Migration & Safe Versioning Report — Anatomy Lab AI

This report documents the migration execution strategy, `db_version` tracking table, and schema upgrade rules for **Anatomy Lab AI**.

---

## 1. Migration Version Tracking System

The system records executed schema updates in the `db_version` tracking table:

```sql
CREATE TABLE IF NOT EXISTS db_version (
    id INT AUTO_INCREMENT PRIMARY KEY,
    version VARCHAR(20) NOT NULL UNIQUE,
    description VARCHAR(255) NOT NULL,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 2. Executed Migration Sequence

| Version | Migration Script | Description | Status |
| :--- | :--- | :--- | :--- |
| `1.0.0` | `ANATOMY_LAB_DATABASE.sql` | Initial Anatomy Lab AI Production Schema (35+ InnoDB Tables) | **APPLIED** |
| `1.0.1` | `ANATOMY_LAB_SEED_DATA.sql` | Foundational Seed Data (11 Systems, 9 Regions, 12 Templates, FAQs, Blog CMS) | **APPLIED** |

---

## 3. Migration Safety Rules

1. **Non-Destructive DDL**: All `CREATE TABLE` queries use `IF NOT EXISTS`. `DROP TABLE` or `DROP DATABASE` statements are strictly forbidden.
2. **Re-executable Seed Data**: All seed queries use `INSERT IGNORE` or `ON DUPLICATE KEY UPDATE` to allow safe re-execution without duplicate key conflicts.
3. **Transaction Safety**: All DDL commands execute using InnoDB storage engine.
