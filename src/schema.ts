// Generated from openapi.json by `npm run generate`. Do not edit.
export interface paths {
    "/sites": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List your sites */
        get: operations["getSites"];
        put?: never;
        /** Quote a new site (returns a portal continuation URL — never creates or charges) */
        post: operations["postSites"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/deploy": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Deploy from the configured git repository (deploy scope) */
        post: operations["postSitesBySlugDeploy"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/deploys": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Deploy history, newest first */
        get: operations["getSitesBySlugDeploys"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Recent log lines (tail of the file, up to 200), plus the same lines folded into timed entries */
        get: operations["getSitesBySlugLogs"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Live health + open incidents (works on non-active sites too) */
        get: operations["getSitesBySlugHealth"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/traffic": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Disk + network usage (billing-period traffic when available) */
        get: operations["getSitesBySlugTraffic"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/analytics": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Request analytics: hourly/daily series + 24h/7d/30d rollups (requests, visitors, status codes, top pages) */
        get: operations["getSitesBySlugAnalytics"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/backups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List backups, newest first */
        get: operations["getSitesBySlugBackups"];
        put?: never;
        /** Back up now (manage scope) */
        post: operations["postSitesBySlugBackups"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/restore": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Restore a backup over the live site (replaces current content; manage scope) */
        post: operations["postSitesBySlugRestore"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/app-update": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One-click app (Ghost, Directus, n8n, Strapi, Umami): installed and newest supported version, and how the last update went */
        get: operations["getSitesBySlugAppUpdate"];
        put?: never;
        /** Update the one-click app to the version on offer: restore point first, health check after, automatic roll-back on failure (manage scope) */
        post: operations["postSitesBySlugAppUpdate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/staging": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Staging status */
        get: operations["getSitesBySlugStaging"];
        put?: never;
        /** Create / refresh / turn off the staging copy (owner-only; billed on plans without staging included; manage scope) */
        post: operations["postSitesBySlugStaging"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/cron": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List scheduled tasks */
        get: operations["getSitesBySlugCron"];
        put?: never;
        /** Add a scheduled task (php/wp commands only, max 5; manage scope) */
        post: operations["postSitesBySlugCron"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/cron/{index}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove a scheduled task by index (manage scope) */
        delete: operations["deleteSitesBySlugCronByIndex"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/domains": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List domains registered on your account */
        get: operations["getDomains"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/domains/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Domain availability + yearly price (read-only). veldhost does not sell registrations self-serve: offered=false means bring your own domain or ask support */
        get: operations["getDomainsSearch"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/domains/{domain}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One registered domain */
        get: operations["getDomainsByDomain"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/domains/{domain}/registrar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Registrar state: registry vs live nameservers, DNSSEC comparison, lock, WHOIS privacy */
        get: operations["getDomainsByDomainRegistrar"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/domains/{domain}/nameservers": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change the delegation (dns scope). Same rules as the portal. 409 (with reason) while a transfer is pending; 409 with continue_url while DNSSEC is active or its DS waiting period (safe_at) runs — that move needs a human */
        put: operations["putDomainsByDomainNameservers"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List your DNS zones */
        get: operations["getDns"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dns/zones/probe": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Probe the live public zone of a domain you are moving to veldhost DNS (dns scope). Dry-run only: returns the records public resolvers answer for it as an import plan (adds/updates/unchanged/skipped/rejected with reasons), the current nameservers, whether DNSSEC is on at the current provider, the registrar detected via RDAP with nameserver instructions, and a continue_url where the human creates the zone. Never writes, never touches the registrar */
        post: operations["postDnsZonesProbe"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dns/{zone}/records": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List zone records (system/DNSSEC records hidden) */
        get: operations["getDnsByZoneRecords"];
        put?: never;
        /** Add a record (live in under a second; dns scope) */
        post: operations["postDnsByZoneRecords"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dns/{zone}/records/{record}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Update a record (dns scope) */
        put: operations["putDnsByZoneRecordsByRecord"];
        post?: never;
        /** Delete a record (dns scope) */
        delete: operations["deleteDnsByZoneRecordsByRecord"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dns/{zone}/export": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Export the zone as a BIND master file (text/plain; SOA and apex NS as comments) */
        get: operations["getDnsByZoneExport"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dns/{zone}/import": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Import a BIND zone file (dns scope). dry_run=true (default) only returns the plan; false applies adds/updates through the same rules as the editor and never deletes */
        post: operations["postDnsByZoneImport"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/data/databases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Your site databases with engine, state and what the token may do (data scope; narrowed by the token's sites) */
        get: operations["getDataDatabases"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/data/databases/{id}/schema": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Tables, views and columns of one database (data scope). The first call prepares the read-only login and introspects: it answers 202 with state "preparing" — poll again after a few seconds */
        get: operations["getDataDatabasesByIdSchema"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/data/query": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Run ONE statement and wait up to wait_s for it (data scope). Site databases: read-only (SELECT, WITH, SHOW, EXPLAIN, DESCRIBE, VALUES); writes, DDL, locks, multiple statements and sleep/file functions are refused with 422 sql_rejected before anything is queued. Warehouse databases with mode rw: also INSERT/UPDATE/DELETE and CREATE/ALTER/DROP TABLE, VIEW, INDEX, TRUNCATE, plus REPLACE and RENAME TABLE on MariaDB only (PostgreSQL: INSERT … ON CONFLICT, ALTER TABLE … RENAME TO) (60 s ceiling); a destructive statement answers 422 needs_confirmation with summary/kind/table until sent again with confirmed: true. Rows are capped at limit (max 1,000) and 30 s */
        post: operations["postDataQuery"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/data/warehouse/databases": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create a database in your warehouse (data scope; not for tokens limited to particular sites). The first database also creates the warehouse container (about a minute); the database is pending until the host created it, then active in /data/databases */
        post: operations["postDataWarehouseDatabases"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/data/warehouse/databases/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Drop a warehouse database and its writer login (data scope; owner, admin or developer). Refused with 409 while a statement is still running on it */
        delete: operations["deleteDataWarehouseDatabasesById"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dashboards": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Your dashboards, every one on your accounts (data scope) */
        get: operations["getDashboards"];
        put?: never;
        /** Create a dashboard, optionally with panels and variables (data scope; owner, admin or developer on an account with an active plan). Panel SQL is read-only and may use the macros $__timeFilter(col), $__timeFrom(), $__timeTo(), $__unixEpochFilter(col), $__unixEpochFrom(), $__unixEpochTo(), $__interval, $__interval_s, $__range_s, $__timeGroup(col[, iv]), $__timeGroupAlias(col[, iv]) and ${variable} */
        post: operations["postDashboards"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dashboards/{uid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One dashboard: its model with every panel (sql only where the token may query that database) */
        get: operations["getDashboardsByUid"];
        /** Replace the whole model (send the version you read; 409 stale_version when it moved on). A panel keeps its editor unless its SQL or database changed */
        put: operations["putDashboardsByUid"];
        post?: never;
        /** Delete a dashboard (author, or account owner/admin) */
        delete: operations["deleteDashboardsByUid"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dashboards/{uid}/panels": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add one panel, below the others unless grid is given */
        post: operations["postDashboardsByUidPanels"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dashboards/{uid}/panels/{key}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Change one panel; fields not sent keep their value */
        put: operations["putDashboardsByUidPanelsByKey"];
        post?: never;
        /** Remove one panel */
        delete: operations["deleteDashboardsByUidPanelsByKey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/dashboards/{uid}/panels/{key}/data": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** The rows behind one panel for a time range: answered from the cache when an identical run is fresh, otherwise a new run with a wait of up to wait_s (data scope; any member of the account). The resolved SQL and the engine error text only when the token may query the panel's database */
        post: operations["postDashboardsByUidPanelsByKeyData"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/data/runs/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One query run: status, rows once succeeded, or the error (data scope) */
        get: operations["getDataRunsById"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/jobs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Your jobs, every one on your accounts (data scope) */
        get: operations["getJobs"];
        put?: never;
        /** Create a job (data scope; owner, admin or developer on an account with an active plan). Every database a step names is checked against YOU now and against the job's author each time it runs */
        post: operations["postJobs"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/jobs/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One job: its trigger, steps, budget and last run */
        get: operations["getJobsById"];
        /** Replace the whole model (send the version you read; 409 stale_version when it moved on). Saving makes you the job's author, and therefore the authority its scheduled runs act with */
        put: operations["putJobsById"];
        post?: never;
        /** Delete a job and its run history (author, or account owner/admin) */
        delete: operations["deleteJobsById"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/jobs/{id}/run": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Run this job now. One run per account at a time: a job that is already running answers with a run whose status is skipped (concurrency skip) or queued (concurrency queue). When the account's monthly spend cap on job minutes is reached the call is refused with 422 error type usage_cap and a billing_url */
        post: operations["postJobsByIdRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/jobs/{id}/runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** This job's run history, newest first */
        get: operations["getJobsByIdRuns"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/jobs/runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Every run on your accounts, newest first — jobs and pipelines in one view */
        get: operations["getJobsRuns"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/jobs/runs/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One run and its steps, optionally after waiting up to wait_s for it to settle (200 settled, 202 still going) */
        get: operations["getJobsRunsById"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/jobs/runs/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Ask a run to stop. A queued run stops at once; a running one stops between steps, never mid-statement */
        post: operations["postJobsRunsByIdCancel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pipelines": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Your pipelines, every one on your accounts (data scope) */
        get: operations["getPipelines"];
        put?: never;
        /** Create a pipeline (data scope; owner, admin or developer on an account with an active plan). Every database it names is checked against YOU now and against its author each time it runs. The answer carries `compile`, so read it before telling anyone it works */
        post: operations["postPipelines"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pipelines/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One pipeline: its SQL files, its sources, the derived graph and how the last run went */
        get: operations["getPipelinesById"];
        /** Replace the whole document (send the version you read; 409 stale_version when it moved on). Saving makes you the author, and therefore the authority its runs act with. A pipeline whose SQL does not compile still saves — `compile.ok` says so */
        put: operations["putPipelinesById"];
        post?: never;
        /** Delete a pipeline and its run history (author, or account owner/admin). The tables it built stay in your warehouse */
        delete: operations["deletePipelinesById"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pipelines/{id}/compile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** What the SQL means, without running it: every problem with its file and line, the dependency graph, the build order and the plan. Reads nothing and writes nothing, so iterate here rather than on a run */
        post: operations["postPipelinesByIdCompile"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pipelines/{id}/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Try it on a sample without writing anything: a couple of hundred rows per source view into throwaway tables, each table built into a temporary one, a sample of the rows back, everything dropped again */
        post: operations["postPipelinesByIdPreview"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pipelines/{id}/run": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Build every table now. One run per account at a time: a pipeline asked for while something else is running answers with a run whose status is skipped */
        post: operations["postPipelinesByIdRun"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/pipelines/{id}/runs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** This pipeline's run history, newest first */
        get: operations["getPipelinesByIdRuns"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List your outbound webhooks (manage scope) */
        get: operations["getWebhooks"];
        put?: never;
        /** Add an outbound webhook. The signing secret is returned ONCE in this response */
        post: operations["postWebhooks"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Delete an outbound webhook */
        delete: operations["deleteWebhooksById"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/{id}/test": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Queue a webhook.test delivery to this endpoint */
        post: operations["postWebhooksByIdTest"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/audit": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Your own audit trail: sign-ins, security changes, purchases, portal actions and API writes, newest first (read scope) */
        get: operations["getAccountAudit"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/invoices": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Issued invoices for your account, newest first — the same list the billing page shows (read scope) */
        get: operations["getAccountInvoices"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Orders proposed on this account and their state (billing scope) */
        get: operations["getOrders"];
        put?: never;
        /** Propose an order for the customer to approve (billing scope). Nothing is bought: owners and billing members are emailed and approve at approve_url */
        post: operations["postOrders"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/orders/{order}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One order: state, price, approve_url and, once approved, where it led (billing scope) */
        get: operations["getOrdersByOrder"];
        put?: never;
        post?: never;
        /** Withdraw an order still awaiting approval (billing scope) */
        delete: operations["deleteOrdersByOrder"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/settings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** PHP/Node.js version and choices, start command, build steps and deploy trigger, domain and its state, extra domains (domain, mode, state), a Laravel site's queue worker, environment variable names (secret values never shown) */
        get: operations["getSitesBySlugSettings"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/env/{key}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** Create or replace a runtime environment variable (manage scope); applies within a minute */
        put: operations["putSitesBySlugEnvByKey"];
        post?: never;
        /** Remove a runtime environment variable (manage scope) */
        delete: operations["deleteSitesBySlugEnvByKey"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/runtime": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Switch PHP version, JavaScript engine and version, Python version or start command (manage scope) */
        patch: operations["patchSitesBySlugRuntime"];
        trace?: never;
    };
    "/sites/{slug}/build": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Build steps and deploy trigger for the next git deploy (deploy scope) */
        patch: operations["patchSitesBySlugBuild"];
        trace?: never;
    };
    "/sites/{slug}/queue-worker": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** A Laravel site's always-on queue worker (manage scope): enabled, workers (1 up to the plan's max_workers in settings.queue_worker), connection (database; needs the site's database). Applied within a minute; workers restart on every deploy */
        patch: operations["patchSitesBySlugQueueWorker"];
        trace?: never;
    };
    "/signup": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** For an assistant helping someone WITHOUT an account: plans, prices and a pre-filled sign-up link the person opens and completes themselves. Public (no token), creates and sends nothing */
        get: operations["getSignup"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/redirects": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add a permanent (301) redirect from a path on the site to a path or an http(s) address (manage scope); at most 20 per site */
        post: operations["postSitesBySlugRedirects"];
        /** Remove the redirect for one path (manage scope) */
        delete: operations["deleteSitesBySlugRedirects"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/domain": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Connect a custom domain (manage scope): connected with next steps, or needs_portal + continue_url when its email must be carried across first. A site that already has a domain keeps it and gets this one as an extra domain: mode redirect (default) or serve */
        post: operations["postSitesBySlugDomain"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/deploys/{id}/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Publish a CI/CD release awaiting approval (deploy scope) */
        post: operations["postSitesBySlugDeploysByIdApprove"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/deploys/{id}/discard": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Discard a release awaiting approval; the live site is untouched (deploy scope) */
        post: operations["postSitesBySlugDeploysByIdDiscard"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/sites/{slug}/deploys/{id}/rollback": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Return the files to an earlier release the host still has; the database is not changed (deploy scope) */
        post: operations["postSitesBySlugDeploysByIdRollback"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/account/team": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Members and their roles, and pending invites (read scope; changing the team is done in the portal) */
        get: operations["getAccountTeam"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/people": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The people on your account, to find a colleague: team members, mailbox users, and personal mailboxes nobody has signed in to yet. Sorted by last name; at most 200. Anyone on the account may call it, mailbox users included (read scope) */
        get: operations["getPeople"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Domains with veldhost email and their mailboxes (read scope) */
        get: operations["getMail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail/{domain}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One email domain: its mailboxes, verification and the DNS records it still needs */
        get: operations["getMailByDomain"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail/mailboxes/{address}/api-keys": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The Email API keys of one mailbox you manage (read scope): access (send, read, write), allowed addresses, expiry, last use, whether sending is paused at the spend cap. Never a key itself; new keys are made in the portal (create_url) */
        get: operations["getMailMailboxesByAddressApiKeys"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail/mailboxes/{address}/api-keys/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Revoke one Email API key at once (manage scope): apps using it stop sending and reading with it */
        delete: operations["deleteMailMailboxesByAddressApiKeysById"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail/{domain}/verify": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Check the verification record now (dns scope); veldhost also checks every 15 minutes */
        post: operations["postMailByDomainVerify"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail-api/send": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Send a message as the key's mailbox or one of its aliases (send permission). Submitted to our mail server as the key, so the mailbox's sending limits, DKIM signing and spam checks apply. Idempotency-Key replays the first answer (200 + idempotent_replay) instead of sending again */
        post: operations["postMailApiSend"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail-api/folders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The mailbox's folders (read permission) */
        get: operations["getMailApiFolders"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail-api/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Messages in a folder, newest first (read permission). Filter by unseen, since (a date), q (text) or message_id (e.g. from a mail.received webhook); page with before = the previous answer's next_before */
        get: operations["getMailApiMessages"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail-api/messages/{uid}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One message: headers, text and html bodies, and its attachments (read permission). Never marks it read */
        get: operations["getMailApiMessagesByUid"];
        put?: never;
        post?: never;
        /** Move to Trash, or delete for good with expunge=true (write permission). A message already in Trash is deleted for good */
        delete: operations["deleteMailApiMessagesByUid"];
        options?: never;
        head?: never;
        /** Mark read or unread, flagged or not (write permission) */
        patch: operations["patchMailApiMessagesByUid"];
        trace?: never;
    };
    "/mail-api/messages/{uid}/raw": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** The whole message as stored, message/rfc822 (read permission) */
        get: operations["getMailApiMessagesByUidRaw"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail-api/messages/{uid}/attachments/{index}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One attachment's bytes, by its index in the message's attachments (read permission) */
        get: operations["getMailApiMessagesByUidAttachmentsByIndex"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail-api/messages/{uid}/move": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Move to another folder (write permission) */
        post: operations["postMailApiMessagesByUidMove"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/mail-api/drafts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Save a draft in Drafts (write permission); recipients are optional */
        post: operations["postMailApiDrafts"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/domains/{domain}/dnssec": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Registered with us: sign the zone and publish its DS at the registry (dns scope). An assistant connection (OAuth or MCP) is asked twice: 409 needs_confirmation with confirm_token first; a personal API token acts on the first call. 403 while DNSSEC is not self-serve for customers (ask us); 409 with continue_url when the zone is not hosted here or the registry holds a DS that is not ours. Registered elsewhere, zone hosted here: signs the zone and returns the DS (ds, ds_records with the DNSKEY fields) to add at your own registrar, status signed (or dnssec_active once the parent DS matches); nothing is published, so it is never asked twice. 404 when the account has neither the domain nor its zone */
        post: operations["postDomainsByDomainDnssec"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/domains/{domain}/glue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Glue records (registry host objects) under a domain registered with us (read scope). 404 while glue records are not self-serve; 502 when the registry cannot be asked */
        get: operations["getDomainsByDomainGlue"];
        /** Add or change one glue record (dns scope; Owner, Administrator or Developer). host is a name inside the domain (ns1 or ns1.example.com); ips is one public IPv4 and optionally one public IPv6. 422 on an invalid host or address, 502 when the registry refuses */
        put: operations["putDomainsByDomainGlue"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/domains/{domain}/glue/{host}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Remove one glue record (dns scope; Owner, Administrator or Developer). 409 while the domain is delegated to that host */
        delete: operations["deleteDomainsByDomainGlueByHost"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/apps": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Managed apps overview (fleet health) */
        get: operations["getApps"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/apps/{app}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** One managed app with component states */
        get: operations["getAppsByApp"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/apps/{app}/incidents": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Incident history for a managed app */
        get: operations["getAppsByAppIncidents"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        Order: {
            /** Format: uuid */
            id: string;
            /** @enum {string} */
            kind: "new_site" | "email_domain" | "email_allowance" | "plan_change" | "staging" | "warehouse" | "data_limits" | "domain_registration";
            /** @enum {string} */
            state: "pending" | "approved" | "checkout" | "declined" | "cancelled" | "expired";
            /** @enum {string} */
            status: "awaiting_approval" | "approved" | "sent_to_payment" | "declined" | "cancelled" | "expired";
            request?: {
                [key: string]: unknown;
            };
            /** @description {summary, lines[{label, cents}], monthly_cents, currency, vat, note} */
            quote: {
                [key: string]: unknown;
            };
            /** Format: uri */
            approve_url: string;
            /** Format: date-time */
            expires_at?: string;
            /** @description {url} once approved */
            result?: {
                [key: string]: unknown;
            } | null;
            /** @description What the client should do now */
            next?: string;
        };
        Error: {
            error: {
                /**
                 * @description Stable machine-readable class.
                 * @enum {string}
                 */
                type: "invalid_request" | "unauthenticated" | "forbidden" | "not_found" | "method_not_allowed" | "conflict" | "idempotency_conflict" | "idempotency_in_progress" | "two_factor_required" | "validation_error" | "rate_limited" | "upstream_error" | "server_error" | "unavailable";
                /** @description Human-readable explanation. */
                message: string;
                /** @description Field → list of messages (422 only). */
                details?: {
                    [key: string]: string[];
                };
                /** @description Same as the X-Request-Id header. */
                request_id: string;
            };
        };
        DataDatabase: {
            id: number;
            name: string;
            /** @enum {string} */
            driver: "mariadb" | "pgsql";
            /** @enum {string} */
            engine: "MariaDB" | "PostgreSQL";
            engine_version?: string | null;
            /** @enum {string} */
            role?: "app" | "warehouse";
            size_bytes?: number | null;
            state?: string;
            /** @enum {string} */
            readonly_state?: "none" | "pending" | "ready" | "failed";
            /** @enum {string} */
            schema_state?: "none" | "pending" | "ready" | "failed";
            /** @description The site's plan includes the workbench (Pro, Business). */
            plan_ok: boolean;
            can_query: boolean;
            /**
             * @description rw for a warehouse database (writable with mode: rw), ro for a site database.
             * @enum {string}
             */
            mode: "ro" | "rw";
            /** @description Warehouse only: the token's user may run writes and DDL. */
            can_write?: boolean;
            /** @description Warehouse only: the token's user may drop the database. */
            can_drop?: boolean;
            /**
             * @description A host action in flight (warehouse).
             * @enum {string|null}
             */
            pending_action?: "create" | "drop" | null;
            error?: string | null;
            app: {
                slug: string;
                name: string;
                /** @enum {string} */
                kind: "site" | "warehouse";
                catalogue?: string | null;
                plan_key?: string;
                /**
                 * Format: uri
                 * @description null for the warehouse (it has no site page).
                 */
                url?: string | null;
            };
        };
        WarehouseStatus: {
            /** @enum {string} */
            state: "none" | "provisioning" | "active" | "failed" | "unavailable";
            eligible: boolean;
            can_manage: boolean;
            slug?: string | null;
            /** Format: date-time */
            requested_at?: string | null;
            error?: string | null;
            database_count: number;
            max_databases: number;
            max_import_mb?: number;
            rw_max_timeout_s?: number;
            memory_mb?: number;
        };
        WarehouseDatabasePending: {
            database: {
                id: number;
                name: string;
                label?: string | null;
                /** @description pending until the host created it; then active (see /data/databases). */
                state: string;
            };
            warehouse: components["schemas"]["WarehouseStatus"];
        };
        DataSchema: {
            /**
             * @description preparing is answered with HTTP 202 — poll again in a few seconds.
             * @enum {string}
             */
            state: "preparing" | "ready" | "failed";
            error?: string | null;
            /** Format: date-time */
            cached_at?: string | null;
            database?: {
                [key: string]: unknown;
            };
            tables: {
                name: string;
                schema?: string;
                /** @enum {string} */
                type: "table" | "view";
                rows_estimate?: number | null;
                size_bytes?: number | null;
                comment?: string | null;
                note?: string | null;
                columns: {
                    name: string;
                    type: string;
                    nullable?: boolean;
                    /** @description PRI, UNI, MUL or empty */
                    key?: string;
                    /** @description Default expression as text. */
                    default?: string | null;
                    extra?: string;
                    note?: string | null;
                }[];
            }[];
        };
        DataRun: {
            id: number;
            /** @enum {string} */
            status: "queued" | "running" | "succeeded" | "failed" | "cancelled";
            /** @enum {string} */
            source?: "editor" | "sample" | "api" | "mcp" | "ddl" | "import";
            /** @enum {string} */
            mode?: "ro" | "rw";
            database_id: number;
            sql: string;
            row_limit?: number;
            timeout_s?: number;
            columns?: {
                name?: string;
                type?: string;
            }[] | null;
            /** @description Rows as arrays in column order; present once succeeded, until the result expires. */
            rows?: unknown[][] | null;
            row_count?: number | null;
            truncated: boolean;
            /** @description rows (row limit hit) or bytes (payload cap hit). */
            truncated_reason?: string | null;
            result_expired?: boolean;
            duration_ms?: number | null;
            /** @description The engine's error line when the statement failed. */
            error?: string | null;
            /**
             * @description Warehouse runs only.
             * @enum {string|null}
             */
            statement_kind?: "read" | "write" | "ddl" | "import" | null;
            /** @description Rows an INSERT/UPDATE/DELETE touched (or rows an import loaded). */
            affected_rows?: number | null;
            last_insert_id?: number | null;
            /** @description A DDL statement or import succeeded: fetch the schema again. */
            schema_changed?: boolean;
            /** @description Import only. */
            warnings?: number | null;
            /** @description Import only. */
            rows_loaded?: number | null;
            /** @description Import only. */
            table?: string | null;
            /** Format: date-time */
            created_at?: string | null;
            /** Format: date-time */
            finished_at?: string | null;
        };
        DashboardCard: {
            /** @description 12 characters; the id in every dashboard URL. */
            uid: string;
            slug?: string;
            title: string;
            description?: string;
            tags?: string[];
            starred?: boolean;
            /** Format: date-time */
            updated_at?: string | null;
            /**
             * Format: date-time
             * @description When someone last opened it in the portal.
             */
            last_viewed_at?: string | null;
            author?: string | null;
            panel_count: number;
            /**
             * Format: uri
             * @description The dashboard in the portal.
             */
            url: string;
            can?: {
                edit?: boolean;
                delete?: boolean;
            };
        };
        DashboardPanel: {
            key: string;
            /** @enum {string} */
            type: "timeseries" | "bar" | "stat" | "gauge" | "table" | "piechart";
            title: string;
            description?: string;
            /** @description null when the database was removed (database_missing). */
            database_id?: number | null;
            database_missing?: boolean;
            /** @description Present only when the token may query the panel's database. */
            sql?: string;
            sql_hidden: boolean;
            grid: {
                x: number;
                y: number;
                w: number;
                h: number;
            };
            /** @description row_limit, min_interval, max_points, unit, decimals, thresholds, legend, color, and a block named after the type (stat, gauge, pie, table); unknown keys round-trip. */
            options?: {
                [key: string]: unknown;
            };
            /** @description Who last changed the SQL — the panel runs with their right to query. */
            editor?: string | null;
        };
        DashboardVariable: {
            name: string;
            label?: string;
            /** @enum {string} */
            kind: "custom" | "query" | "textbox";
            multi?: boolean;
            include_all?: boolean;
            /** @description A string, or a list of strings for multi; "$__all" selects every option. */
            default?: unknown;
            /** @description custom only */
            options?: {
                value?: string;
                label?: string;
            }[];
            /** @description query only */
            database_id?: number | null;
            /** @description query only: first column = value, second = label; macros allowed. */
            sql?: string;
            /**
             * @description textbox only: number inserts bare digits instead of a quoted literal.
             * @enum {string|null}
             */
            validate?: "number" | null;
        };
        Dashboard: {
            /** @enum {string} */
            schema: "veldhost.dashboard/v1";
            uid: string;
            slug?: string;
            title: string;
            description?: string;
            tags?: string[];
            time: {
                from: string;
                to: string;
            };
            refresh_s: number;
            /** @description Optimistic: send it back on PUT; a stale one is a 409 stale_version. */
            version: number;
            starred?: boolean;
            author?: string | null;
            can?: {
                edit?: boolean;
                delete?: boolean;
            };
            variables: components["schemas"]["DashboardVariable"][];
            panels: components["schemas"]["DashboardPanel"][];
            /** Format: uri */
            url?: string;
        };
        DashboardModelInput: {
            title: string;
            description?: string;
            tags?: string[];
            time?: {
                /** @default now-24h */
                from?: string;
                /** @default now */
                to?: string;
            };
            /** @description 0 (off) or at least 30. */
            refresh_s?: number;
            /** @description PUT only: the version you read. */
            version?: number;
            variables?: components["schemas"]["DashboardVariable"][];
            panels?: {
                /** @description Omit for a new panel. */
                key?: string;
                /** @enum {string} */
                type: "timeseries" | "bar" | "stat" | "gauge" | "table" | "piechart";
                title: string;
                description?: string;
                database_id?: number | null;
                sql?: string;
                grid?: {
                    [key: string]: unknown;
                };
                options?: {
                    [key: string]: unknown;
                };
            }[];
        };
        JobStepRun: {
            key: string;
            position?: number;
            /** @enum {string} */
            type: "run_pipeline" | "sql" | "refresh_dashboard" | "notify_email" | "notify_webhook" | "wait" | "run_job" | "condition";
            name?: string | null;
            /** @enum {string} */
            status: "queued" | "running" | "succeeded" | "failed" | "skipped" | "cancelled";
            /** Format: date-time */
            started_at?: string | null;
            /** Format: date-time */
            finished_at?: string | null;
            duration_ms?: number | null;
            rows_read?: number | null;
            rows_written?: number | null;
            message?: string | null;
            /** @description Typed per step type: affected_rows, warmed/failed panels, recipients, delivery id, … */
            output?: {
                [key: string]: unknown;
            } | null;
            /** @description Only with ?log=1, and only for a member who may run jobs. */
            log?: string | null;
        };
        JobRun: {
            id: number;
            job_id?: number | null;
            job_name?: string | null;
            /** @enum {string} */
            trigger: "manual" | "schedule" | "after_job" | "api" | "mcp" | "preview" | "dry_run";
            /**
             * @description skipped = the platform declined on purpose; skip_reason says why.
             * @enum {string}
             */
            status: "queued" | "running" | "succeeded" | "failed" | "cancelled" | "skipped";
            /**
             * @description Only on a skipped run: running = the previous run was still going, queue_full = too many waiting for the account, cap = the month's spend cap on job minutes is reached (raise it on the billing page), unpaid = the account's plan has not been paid for (an unfinished checkout, or a plan that ended).
             * @enum {string|null}
             */
            skip_reason?: "running" | "queue_full" | "cap" | "unpaid" | null;
            /** Format: date-time */
            scheduled_for?: string | null;
            /** Format: date-time */
            started_at?: string | null;
            /** Format: date-time */
            finished_at?: string | null;
            duration_ms?: number | null;
            rows_read?: number | null;
            rows_written?: number | null;
            failed_step?: string | null;
            message?: string | null;
            budget?: {
                [key: string]: unknown;
            };
            cancel_requested?: boolean;
            steps: components["schemas"]["JobStepRun"][];
            log?: string | null;
            /** @description True for a viewer or billing member: the run is theirs to see, its SQL is not. */
            log_hidden?: boolean;
            /** @description List responses only: the name of the job or pipeline this run belongs to. */
            name?: string;
            /**
             * @description List responses only.
             * @enum {string}
             */
            kind?: "job" | "pipeline";
            launched?: {
                /** @enum {string} */
                by: "schedule" | "person" | "api" | "mcp" | "after_job" | "preview" | "dry_run";
                /** @description By schedule · By <person> · By API · By MCP · After "<job>" · Preview · Dry run. */
                label: string;
            };
            /** @description List responses only: where a person reads this run. */
            url?: string;
        };
        Job: {
            id: number;
            name: string;
            description?: string;
            trigger: {
                /** @enum {string} */
                kind: "manual" | "schedule" | "after_job";
                /** @description Five fields, read in `timezone`. */
                cron?: string | null;
                /** @description IANA name; "every day at 03:00" survives a DST change. */
                timezone?: string;
                preset?: string | null;
                after_job_id?: number | null;
                human?: string;
                /** Format: date-time */
                next_run_at?: string | null;
            };
            enabled: boolean;
            /** @enum {string} */
            concurrency?: "skip" | "queue";
            /** @description max_seconds, max_rows, max_extract_mb, memory_mb and where the number came from (plan | account | job). */
            budget?: {
                [key: string]: unknown;
            } | null;
            on_failure?: {
                [key: string]: unknown;
            };
            steps: {
                [key: string]: unknown;
            }[];
            version: number;
            /** @description Your own star, not the account's. */
            starred?: boolean;
            last_run?: {
                [key: string]: unknown;
            } | null;
            /** @description The person the job runs as: whoever last saved it, whose rights every run is checked against. Not the author. */
            run_as?: string | null;
            /** Format: date-time */
            updated_at?: string | null;
            /** Format: uri */
            url?: string;
        };
        PipelineFile: {
            name: string;
            /** @description Any number of `;`-separated CREATE OR REFRESH SOURCE VIEW / TABLE statements. */
            sql: string;
        };
        PipelineGraphNode: {
            key: string;
            /** @enum {string} */
            kind: "source_view" | "table";
            name: string;
            file?: string | null;
            line?: number | null;
            /** @description source_view only: the alias it reads. */
            source?: string | null;
            database?: string | null;
            /** @enum {string|null} */
            engine?: "mariadb" | "pgsql" | null;
            /** @description source_view only: the staging table it lands in. */
            staging?: string | null;
            /**
             * @description table only: upsert with a KEY, replace without.
             * @enum {string|null}
             */
            mode?: "replace" | "upsert" | null;
            key_columns?: string[] | null;
            /** @description From the last successful run; null before there has been one. */
            columns?: {
                name?: string;
                type?: string;
            }[] | null;
        };
        PipelineProblem: {
            file?: string | null;
            line?: number | null;
            /** @description The name the statement defines. */
            statement?: string | null;
            /** @description Stable: unknown_statement, unknown_table, unknown_database, unknown_source, source_missing, mixed_sources, two_warehouses, cycle, duplicate_name, sql_rejected, sources_off_node, not_writable, … */
            type: string;
            message: string;
        };
        PipelineCompile: {
            ok: boolean;
            errors: components["schemas"]["PipelineProblem"][];
            warnings: components["schemas"]["PipelineProblem"][];
            graph: {
                nodes: components["schemas"]["PipelineGraphNode"][];
                edges: {
                    from: string;
                    to: string;
                }[];
            };
            /** @description The order the source views are staged and the tables are built in. */
            order: string[];
            /** @description veldhost.plan/v1 — what the warehouse is asked to do. Null when it does not compile. */
            plan?: {
                [key: string]: unknown;
            } | null;
            lineage?: {
                [key: string]: unknown;
            };
        };
        Pipeline: {
            id: number;
            name: string;
            /** @description Names the staging tables in your warehouse; never changes. */
            slug: string;
            description?: string;
            files: components["schemas"]["PipelineFile"][];
            /** @description alias → database id, on pipelines written before the SQL named its databases. */
            sources: {
                [key: string]: number;
            };
            /** @description The warehouse the SQL resolved to. */
            target_database_id?: number | null;
            target?: {
                [key: string]: unknown;
            };
            graph?: {
                [key: string]: unknown;
            };
            order?: string[];
            compiled?: {
                ok: boolean;
                /** Format: date-time */
                compiled_at?: string | null;
                errors?: components["schemas"]["PipelineProblem"][];
                warnings?: components["schemas"]["PipelineProblem"][];
                error?: string | null;
            };
            options?: {
                [key: string]: unknown;
            };
            version: number;
            last_run?: {
                [key: string]: unknown;
            } | null;
            lineage?: {
                [key: string]: unknown;
            };
            starred?: boolean;
            /** @description The person the pipeline runs as: whoever last saved it. Not the author. */
            run_as?: string | null;
            /** Format: date-time */
            updated_at?: string | null;
            /** Format: uri */
            url?: string;
        };
        PipelineModelInput: {
            name: string;
            description?: string;
            /** @description PUT only: the version you read. */
            version?: number;
            /** @description Optional: the warehouse to build in when the SQL does not say (<warehouse>.<table>) and the account has more than one. */
            target_database_id?: number;
            /** @description Optional, older pipelines only: alias → database id. New SQL names its databases directly. */
            sources?: {
                [key: string]: number;
            };
            files: components["schemas"]["PipelineFile"][];
            options?: {
                /** @description Rebuild every table every run instead of upserting into the ones with a KEY. */
                full_refresh?: boolean;
            };
        };
        JobModelInput: {
            name: string;
            description?: string;
            enabled?: boolean;
            /**
             * @default skip
             * @enum {string}
             */
            concurrency?: "skip" | "queue";
            /** @description PUT only: the version you read. */
            version?: number;
            trigger?: {
                /** @enum {string} */
                kind: "manual" | "schedule" | "after_job";
                /** @description Five fields: minute hour day month weekday. */
                cron?: string;
                /** @default UTC */
                timezone?: string;
                /** @description after_job only: the job this one follows. */
                job_id?: number;
            };
            budget?: {
                max_seconds?: number;
                max_rows?: number;
            };
            on_failure?: {
                email?: boolean;
                webhook_endpoint_ids?: number[];
            };
            steps?: {
                /** @description Omit and we assign s1, s2, … */
                key?: string;
                /** @enum {string} */
                type: "run_pipeline" | "sql" | "refresh_dashboard" | "notify_email" | "notify_webhook" | "wait" | "run_job" | "condition";
                name?: string;
                /**
                 * @description Kept for jobs written as a list: carry on past a failure (the run still fails). A job with depends_on uses edges instead.
                 * @default false
                 */
                continue_on_failure?: boolean;
                /** @description Which steps this one waits for. A step with none is a root; a job where NO step has any is run as a list, in order. Steps run one at a time in topological order. */
                depends_on?: {
                    /** @description Another step of this job. */
                    key: string;
                    /**
                     * @description true / false only off a condition step. A skipped upstream matches always and nothing else, so skips propagate.
                     * @default success
                     * @enum {string}
                     */
                    when?: "success" | "failure" | "always" | "true" | "false";
                }[];
                /** @description Canvas coordinates {x, y}. Stored, and ignored when the job runs. */
                pos?: {
                    [key: string]: unknown;
                };
                /** @description condition: the question this step asks. It succeeds either way; its answer is {result, observed} and the edges out of it decide what runs. */
                test?: {
                    /** @enum {string} */
                    kind: "output" | "sql";
                    /** @description output: the step whose result to read. */
                    step?: string;
                    /**
                     * @description output: which field of it.
                     * @enum {string}
                     */
                    field?: "rows_written" | "rows_read" | "status" | "warmed" | "failed" | "affected_rows" | "statements";
                    /** @description sql: a database you may query. */
                    database_id?: number;
                    /** @description sql: one read-only SELECT; the first cell is what gets compared. */
                    sql?: string;
                    /** @enum {string} */
                    op: "==" | "!=" | ">" | ">=" | "<" | "<=" | "is_null" | "is_not_null";
                    /** @description A number or a word. Not used by is_null / is_not_null. */
                    value?: unknown;
                };
                /** @description sql: a warehouse database you may write (from /data/databases). */
                database_id?: number;
                /** @description sql: up to 50 statements, run in order, stopping at the first error. */
                sql?: string;
                /** @description refresh_dashboard: from /dashboards. */
                dashboard_uid?: string;
                /** @description refresh_dashboard: {from, to}. */
                time?: {
                    [key: string]: unknown;
                };
                /** @description notify_email: {members: [user ids on this account]}. */
                to?: {
                    [key: string]: unknown;
                };
                subject?: string;
                /** @description May use {{job.name}}, {{run.status}}, {{run.duration}}, {{run.url}} and {{step.<key>.<field>}}, where <field> is one of rows_written, rows_read, status, warmed, failed, affected_rows, statements. */
                body?: string;
                /** @description notify_email: {database_id, sql} — a read-only query, sent as CSV. */
                attach?: {
                    [key: string]: unknown;
                };
                /** @enum {string} */
                only_on?: "always" | "success" | "failure";
                /** @description notify_webhook: one of your endpoints (from /webhooks). */
                endpoint_id?: number;
                /** @description wait: 1-300. */
                seconds?: number;
                /** @description run_job: another job on this account. */
                job_id?: number;
                /** @description run_job: wait for it to finish (default true). */
                wait?: boolean;
                /** @description run_pipeline: one of the account's pipelines (from GET /pipelines). */
                pipeline_id?: number;
                /**
                 * @description run_pipeline: rebuild every table the pipeline writes instead of topping them up.
                 * @default false
                 */
                full_refresh?: boolean;
            }[];
        };
        PanelData: {
            run: {
                id: number;
                /** @enum {string} */
                status: "queued" | "running" | "succeeded" | "failed" | "cancelled";
                /** @description Answered from an earlier identical run. */
                cached: boolean;
                columns?: {
                    name?: string;
                    type?: string;
                }[] | null;
                rows?: unknown[][] | null;
                row_count?: number | null;
                truncated: boolean;
                truncated_reason?: string | null;
                duration_ms?: number | null;
                /** Format: date-time */
                finished_at?: string | null;
                /**
                 * Format: date-time
                 * @description When this cached answer stops being served.
                 */
                expires_at?: string | null;
                /** @description A customer-safe sentence when the run failed. */
                error?: string | null;
                /** @description The engine's error, only when the token may query the database. */
                error_detail?: string | null;
            };
            resolved: {
                /** @description Epoch seconds, after snapping. */
                from: number;
                to: number;
                /** @description What $__interval expanded to. */
                interval_s: number;
                /** @description The expanded SQL, only when the token may query the database. */
                sql?: string;
            };
            budget: {
                used: number;
                limit: number;
            };
        };
        PageMeta: {
            /** @description Pass as ?cursor= for the next page; null on the last page. */
            next_cursor: string | null;
            has_more: boolean;
        };
        QueuedAction: {
            /**
             * @description What was queued, or already_queued when the same action was already pending.
             * @enum {string}
             */
            status: "deploy_queued" | "backup_queued" | "restore_queued" | "staging_creating" | "staging_refreshing" | "staging_destroying" | "already_queued";
            repo?: string;
            ref?: string;
            filename?: string;
            /** Format: uri */
            url?: string;
        };
        Site: {
            slug: string;
            name: string;
            stack: string;
            /** @description active, provisioning, suspended, … */
            state: string;
            /** Format: uri */
            url: string;
            /** @description Last probe result: ok, failing, … (null before the first probe). */
            health?: string | null;
            /** @description idle, running, failed, … */
            deploy_state?: string | null;
            /**
             * @description What a push to the repository does: push deploys the configured branch, release deploys only a matching pushed tag, manual never deploys from a webhook.
             * @enum {string}
             */
            deploy_mode?: "push" | "release" | "manual";
            /** @description The tag glob release mode deploys (e.g. v*); null unless deploy_mode is release. */
            release_pattern?: string | null;
        };
        SiteHealth: {
            slug: string;
            state: string;
            /** Format: uri */
            url: string;
            health?: string | null;
            /** Format: date-time */
            health_checked_at?: string | null;
            /** @description False when the probe is older than 30 minutes. */
            health_is_fresh: boolean;
            deploy_state?: string | null;
            open_incidents: components["schemas"]["Incident"][];
        };
        Incident: {
            id: string;
            title: string;
            summary?: string;
            severity: string;
            status: string;
            open?: boolean;
            /** Format: date-time */
            started_at?: string | null;
            /** Format: date-time */
            resolved_at?: string | null;
        };
        Deploy: {
            /** @description Pass to approve, discard or rollback. */
            id: number;
            /** @description git, upload, rollback, … */
            source: string;
            ref?: string | null;
            commit?: string | null;
            /** @enum {string} */
            status: "queued" | "running" | "awaiting_approval" | "success" | "failed" | "discarded";
            /** Format: date-time */
            at: string;
            /** @description The release name, when the site uses releases. */
            release?: string | null;
            awaiting_approval: boolean;
            can_roll_back_to: boolean;
            message?: string | null;
        };
        LogLines: {
            /** @enum {string} */
            log: "app" | "php" | "nginx-error" | "access";
            /** @description The raw lines, oldest first. A line may continue the entry above it (a stack frame, "[previous exception]"): read `entries` for events. */
            lines: string[];
            /**
             * Format: date-time
             * @description When the live release went out (UTC); null when no deploy is on record.
             */
            live_deploy_at?: string | null;
            /** @description The same lines folded into events, oldest first: a multi-line Laravel entry (stack, previous exceptions, JSON context) is one entry. */
            entries?: components["schemas"]["LogEntry"][];
        };
        LogEntry: {
            /**
             * Format: date-time
             * @description When it was logged (UTC); null when the line carries no readable time.
             */
            time: string | null;
            /**
             * @description null = neither an error nor a warning.
             * @enum {string|null}
             */
            level: "error" | "warn" | null;
            message: string;
            /** @description Exception class, when the entry names one. */
            exception?: string | null;
            /** @description Release directory the code ran from, when a path in the entry names one (releases/<id>/). */
            release?: string | null;
            /** @description How many of `lines` this entry spans. */
            line_count: number;
            /** @description Index of its first line in `lines`. */
            first_line: number;
            /** @description Logged at or after live_deploy_at; null when either time is unknown. */
            after_live_deploy?: boolean | null;
        };
        Traffic: {
            slug: string;
            disk_used_bytes?: number | null;
            disk_total_bytes?: number | null;
            period_rx_bytes?: number | null;
            period_tx_bytes?: number | null;
            net_rx_bytes?: number | null;
            net_tx_bytes?: number | null;
            /** @description False until the host sampler has run. */
            sampled: boolean;
        };
        Analytics: {
            slug: string;
            /** Format: date-time */
            updated_at?: string | null;
            tz: string;
            /** @description 24h/7d/30d rollups: requests, visitors, status codes, top pages. err_rate is server errors only (5xx / requests); 4xx are reported separately (rate_4xx, s4_bot, s4_human, codes_4xx, top_4xx_paths, top_4xx_sources). */
            windows?: {
                [key: string]: unknown;
            } | null;
            hourly: {
                [key: string]: unknown;
            }[];
            daily: {
                [key: string]: unknown;
            }[];
            sampled: boolean;
        };
        Backup: {
            id: number;
            filename: string;
            /** @description nightly, manual, pre-deploy, … */
            kind: string;
            size_bytes?: number | null;
        };
        StagingStatus: {
            slug: string;
            enabled: boolean;
            state?: string | null;
            /** Format: uri */
            url?: string | null;
            /** Format: date-time */
            synced_at?: string | null;
            /** @description Basic-auth password; owners only. */
            password?: string;
        };
        CronJob: {
            index: number;
            /** @description 5-field cron expression. */
            schedule: string;
            command: string;
        };
        Domain: {
            domain: string;
            status: string;
            /** Format: date-time */
            registered_at?: string | null;
            /** Format: date-time */
            expires_at?: string | null;
            auto_renew: boolean;
            locked: boolean;
            dnssec_enabled: boolean;
            transfer_state?: string | null;
            /** @enum {string|null} */
            ns_mode?: "veldhost" | "custom" | null;
            /** @description Delegation from the stored registry snapshot. */
            nameservers: string[];
            /** Format: date-time */
            nameservers_checked_at?: string | null;
            registry_status?: string | null;
            whois_privacy?: boolean | null;
        };
        DomainRegistrar: {
            domain: string;
            registry_reachable: boolean;
            nameservers: {
                mode?: string | null;
                registry?: string[];
                resolver?: string[];
                veldhost?: string[];
                state?: string;
                on_our_dns?: boolean;
            };
            dnssec: {
                zone_signed?: boolean;
                state?: string;
                our_ds?: string[];
                registry_ds?: string[];
            };
            lock: {
                locked?: boolean;
                registry_status?: string | null;
            };
            whois_privacy?: boolean | null;
            zone_hosted_here: boolean;
        };
        DomainSearch: {
            /** @description False when availability search is not enabled; results is then empty. */
            configured: boolean;
            query?: string;
            /** @enum {string} */
            currency?: "EUR";
            results: {
                domain?: string;
                /** @description null when the registry could not be asked — not the same as taken */
                available?: boolean | null;
                /** @description Per year. */
                price?: number | null;
                min_years?: number | null;
                total_price?: number | null;
            }[];
            /** Format: uri */
            continue_url?: string;
            note?: string;
        };
        DnsZone: {
            zone: string;
            dnssec_signed: boolean;
            registered_here: boolean;
        };
        DnsRecord: {
            id: number;
            /** @description @ for the apex, * for wildcard, or a label. */
            name: string;
            /** @enum {string} */
            type: "A" | "AAAA" | "CNAME" | "MX" | "TXT" | "NS" | "SRV" | "CAA" | "PTR";
            ttl: number;
            content: string;
        };
        AppOperation: {
            id: number;
            /** @enum {string} */
            kind: "update" | "admin_password" | "n8n_password";
            /**
             * @description not_started: refused before anything changed. rolled_back: the update failed its health check and the site was put back as it was just before. rollback_failed / lost: we cannot vouch for the app; the restore point (restore_point) puts it back.
             * @enum {string}
             */
            state: "queued" | "running" | "succeeded" | "not_started" | "rolled_back" | "rollback_failed" | "lost";
            from?: string | null;
            to?: string | null;
            detail?: string | null;
            /** @description File name of the "pre-update" backup taken first (see /sites/{slug}/backups). */
            restore_point?: string | null;
            /** Format: date-time */
            requested_at?: string | null;
            /** Format: date-time */
            finished_at?: string | null;
        };
        AppUpdate: {
            slug: string;
            /** @enum {string} */
            app: "ghost" | "directus" | "n8n" | "strapi" | "umami";
            installed?: string | null;
            /** @description The newest version we have tested and support for this site. */
            latest?: string | null;
            update_available: boolean;
            /** @description The update on offer is a new major version. */
            major?: boolean;
            blocked_reason?: string | null;
            running?: components["schemas"]["AppOperation"] | null;
            last_update?: components["schemas"]["AppOperation"] | null;
        };
        SiteQuote: {
            /** @enum {string} */
            status: "confirmation_required";
            message?: string;
            /**
             * Format: uri
             * @description Portal URL where the human reviews the price and confirms.
             */
            continue_url: string;
        };
        App: {
            slug: string;
            name: string;
            repository?: string | null;
            production: {
                health?: string;
                commit?: string | null;
            };
            staging: {
                health?: string;
                commit?: string | null;
            };
            open_alerts: number;
            /** @description Detail only: website, certificate, backups, background_jobs, scheduler → state. */
            components?: {
                [key: string]: string;
            };
        };
    };
    responses: {
        /** @description Missing, invalid, expired or revoked token (type: unauthenticated). */
        Unauthorized: {
            headers: {
                "X-Request-Id": components["headers"]["X-Request-Id"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description The token lacks the scope, is not pinned to this site, or the action is owner-only (type: forbidden). */
        Forbidden: {
            headers: {
                "X-Request-Id": components["headers"]["X-Request-Id"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description No such resource for this token (type: not_found). */
        NotFound: {
            headers: {
                "X-Request-Id": components["headers"]["X-Request-Id"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description The site is not active, the action needs a human in the portal (continue_url), or the Idempotency-Key was used for a different request (type: conflict | idempotency_conflict). */
        Conflict: {
            headers: {
                "X-Request-Id": components["headers"]["X-Request-Id"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"] & {
                    /** Format: uri */
                    continue_url?: string;
                };
            };
        };
        /** @description Invalid input; details maps field → messages (type: validation_error). */
        ValidationError: {
            headers: {
                "X-Request-Id": components["headers"]["X-Request-Id"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description More than 120 requests in a minute from one token or assistant, more than 30 long polls (wait_s) a minute from one, or more than this endpoint's own per-user limit (type: rate_limited). */
        RateLimited: {
            headers: {
                "X-Request-Id": components["headers"]["X-Request-Id"];
                "Retry-After": components["headers"]["Retry-After"];
                "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description The registry or availability service did not answer (type: upstream_error). Nothing was changed. */
        UpstreamError: {
            headers: {
                "X-Request-Id": components["headers"]["X-Request-Id"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
        /** @description The warehouse cannot be created right now: provisioning is off in this environment, the container failed, or no node has room (type: unavailable | capacity). Contact us. */
        Unavailable: {
            headers: {
                "X-Request-Id": components["headers"]["X-Request-Id"];
                [name: string]: unknown;
            };
            content: {
                "application/json": components["schemas"]["Error"];
            };
        };
    };
    parameters: {
        /** @description Page size (default 20, max 100). */
        limit: number;
        /** @description Opaque cursor from a previous response's meta.next_cursor. */
        cursor: string;
        /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
        IdempotencyKey: string;
        /** @description Site slug (from GET /sites). */
        slug: string;
        /** @description Zone name, e.g. example.com (from GET /dns). */
        zone: string;
        /** @description Registered domain name (from GET /domains). */
        domain: string;
        /** @description Record id (from GET /dns/{zone}/records). */
        record: number;
        /** @description Cron job index (from GET /sites/{slug}/cron). */
        index: number;
        /** @description App slug (from GET /apps). */
        app: string;
        /** @description Dashboard uid (from GET /dashboards). */
        uid: string;
        /** @description Panel key (from GET /dashboards/{uid}). */
        panelKey: string;
        /** @description Job id (from GET /jobs). */
        jobId: number;
        /** @description Pipeline id (from GET /pipelines). */
        pipelineId: number;
    };
    requestBodies: never;
    headers: {
        /** @description Unique id of this request; equals error.request_id on failures. Quote it to support. */
        "X-Request-Id": string;
        /** @description This endpoint's own limit for you (per user, shared by all of your tokens): the requests it allows in its window, which is a minute on most endpoints. The per-token limit across every endpoint is separate and is not reported in these headers. */
        "X-RateLimit-Limit": number;
        /** @description Requests left on this endpoint's limit in the current window. */
        "X-RateLimit-Remaining": number;
        /** @description Seconds to wait before retrying (429 only). */
        "Retry-After": number;
        /** @description Present (true) when this response was replayed from an earlier request with the same Idempotency-Key. */
        "Idempotent-Replayed": "true";
    };
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    getSites: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Sites with state, url, health, deploy_state */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        sites: components["schemas"]["Site"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSites: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    name: string;
                    stack?: string;
                    /** @description App catalogue key (wordpress, woocommerce, prestashop, nextcloud, matomo, static, laravel, php, git); only available apps are accepted and some need the Pro plan or higher */
                    app?: string;
                    plan: string;
                };
            };
        };
        responses: {
            /** @description Quote + continue_url for human confirmation */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SiteQuote"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugDeploy: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description Branch, tag or commit to deploy this once; defaults to the configured branch. It does not change the configured branch (set that in the portal) */
                    ref?: string;
                };
            };
        };
        responses: {
            /** @description Deploy (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QueuedAction"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugDeploys: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deploys */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        deploys: components["schemas"]["Deploy"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugLogs: {
        parameters: {
            query?: {
                log?: "app" | "php" | "nginx-error" | "access";
            };
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Last 200 lines and their entries */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LogLines"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugHealth: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description health, freshness, open_incidents */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SiteHealth"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugTraffic: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description usage sample */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Traffic"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugAnalytics: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description analytics sample */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Analytics"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugBackups: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Backups */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        backups: components["schemas"]["Backup"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugBackups: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Backup (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QueuedAction"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugRestore: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    backup_id: number;
                };
            };
        };
        responses: {
            /** @description Restore (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QueuedAction"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugAppUpdate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Update status */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AppUpdate"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugAppUpdate: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description The version GET reported as latest; refused (409) when the offer has changed since */
                    version?: string;
                };
            };
        };
        responses: {
            /** @description App update (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "update_queued" | "already_queued";
                        message?: string;
                        operation: components["schemas"]["AppOperation"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugStaging: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description enabled, state, url */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["StagingStatus"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugStaging: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    action: "create" | "refresh" | "off";
                };
            };
        };
        responses: {
            /** @description Staging action (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QueuedAction"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugCron: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description cron_jobs with index */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        cron_jobs: components["schemas"]["CronJob"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugCron: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description 5-field cron, e.g. *\/5 * * * * */
                    schedule: string;
                    command: string;
                };
            };
        };
        responses: {
            /** @description Saved */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "cron_saved";
                        index: number;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    deleteSitesBySlugCronByIndex: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
                /** @description Cron job index (from GET /sites/{slug}/cron). */
                index: components["parameters"]["index"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Removed */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "cron_removed";
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDomains: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description expiry, auto_renew, dnssec, transfer_state */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        domains: components["schemas"]["Domain"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDomainsSearch: {
        parameters: {
            query: {
                /** @description Keyword (fans out over common TLDs) or full domain. */
                query: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description results with price, min_years, total_price */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DomainSearch"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
            502: components["responses"]["UpstreamError"];
        };
    };
    getDomainsByDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Registered domain name (from GET /domains). */
                domain: components["parameters"]["domain"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Domain detail */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        domain: components["schemas"]["Domain"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDomainsByDomainRegistrar: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Registered domain name (from GET /domains). */
                domain: components["parameters"]["domain"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description nameservers{registry,resolver,state}, dnssec{state,our_ds,registry_ds}, lock, whois_privacy */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DomainRegistrar"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    putDomainsByDomainNameservers: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Registered domain name (from GET /domains). */
                domain: components["parameters"]["domain"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    mode: "veldhost" | "custom";
                    /** @description Required when mode=custom: 2-6 hostnames outside this domain. */
                    nameservers?: string[];
                };
            };
        };
        responses: {
            /** @description nameservers_updated */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "nameservers_updated";
                        domain: string;
                        nameservers: string[];
                        note?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
            502: components["responses"]["UpstreamError"];
        };
    };
    getDns: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description zones with DNSSEC state */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        zones: components["schemas"]["DnsZone"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postDnsZonesProbe: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description The domain as people type it, e.g. example.com — no scheme, no www. */
                    domain: string;
                    /** @description Optional slug of one of your sites: its apex/www A records are laid over the live ones in the plan. */
                    site?: string;
                };
            };
        };
        responses: {
            /** @description domain, reachable, exists, nameservers, dnssec, registrar{name,guide}, veldhost_nameservers, summary{adds,updates,unchanged,rejected,skipped}, adds[], updates[], unchanged[], skipped[], rejected[], continue_url */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        domain: string;
                        reachable: boolean;
                        exists?: boolean;
                        delegated_here?: boolean;
                        veldhost_nameservers?: string[];
                        /** @enum {boolean} */
                        dry_run: true;
                        summary: {
                            [key: string]: unknown;
                        };
                        continue_url: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDnsByZoneRecords: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path: {
                /** @description Zone name, e.g. example.com (from GET /dns). */
                zone: components["parameters"]["zone"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description records + nameservers */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        records: components["schemas"]["DnsRecord"][];
                        zone?: string;
                        nameservers?: string[];
                        editable_types?: string[];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postDnsByZoneRecords: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Zone name, e.g. example.com (from GET /dns). */
                zone: components["parameters"]["zone"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description @ for the apex, * for wildcard, or a label like www */
                    name: string;
                    /** @enum {string} */
                    type: "A" | "AAAA" | "CNAME" | "MX" | "TXT" | "NS" | "SRV" | "CAA" | "PTR";
                    ttl: number;
                    content: string;
                };
            };
        };
        responses: {
            /** @description Added */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "record_added";
                        id: number;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    putDnsByZoneRecordsByRecord: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Zone name, e.g. example.com (from GET /dns). */
                zone: components["parameters"]["zone"];
                /** @description Record id (from GET /dns/{zone}/records). */
                record: components["parameters"]["record"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description @ for the apex, * for wildcard, or a label like www */
                    name: string;
                    /** @enum {string} */
                    type: "A" | "AAAA" | "CNAME" | "MX" | "TXT" | "NS" | "SRV" | "CAA" | "PTR";
                    ttl: number;
                    content: string;
                };
            };
        };
        responses: {
            /** @description Updated */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "record_updated";
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    deleteDnsByZoneRecordsByRecord: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Zone name, e.g. example.com (from GET /dns). */
                zone: components["parameters"]["zone"];
                /** @description Record id (from GET /dns/{zone}/records). */
                record: components["parameters"]["record"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Deleted */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "record_removed";
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDnsByZoneExport: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Zone name, e.g. example.com (from GET /dns). */
                zone: components["parameters"]["zone"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Zone file */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "text/plain": string;
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postDnsByZoneImport: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Zone name, e.g. example.com (from GET /dns). */
                zone: components["parameters"]["zone"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description RFC 1035 master-file text, up to 256 KB. A, AAAA, CNAME, MX, TXT, SRV, CAA and sub-zone NS are imported; SOA and apex NS are skipped. */
                    zone_file: string;
                    /** @default true */
                    dry_run?: boolean;
                };
            };
        };
        responses: {
            /** @description Plan: summary{adds,updates,unchanged,rejected,skipped} + per-line lists with reasons; applied{added,updated,failed} when dry_run=false */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        summary: {
                            [key: string]: unknown;
                        };
                        applied?: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDataDatabases: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description databases[] + meta */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        databases: components["schemas"]["DataDatabase"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDataDatabasesByIdSchema: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Schema (state ready or failed) */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DataSchema"];
                };
            };
            /** @description Still preparing — poll again */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DataSchema"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postDataQuery: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description From /data/databases. */
                    database_id: number;
                    /** @description One read-only statement. */
                    sql: string;
                    /** @default 500 */
                    limit?: number;
                    /**
                     * @description How long to wait for the result before answering 202.
                     * @default 10
                     */
                    wait_s?: number;
                    /**
                     * @description rw writes to a warehouse database; ignored (stays ro) for a site database.
                     * @default ro
                     * @enum {string}
                     */
                    mode?: "ro" | "rw";
                    /**
                     * @description Warehouse: accept a destructive statement after a needs_confirmation answer.
                     * @default false
                     */
                    confirmed?: boolean;
                };
            };
        };
        responses: {
            /** @description The run settled within wait_s: run with columns + rows (succeeded) or error (failed) */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["DataRun"];
                    };
                };
            };
            /** @description Still running — poll GET /data/runs/{id} */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["DataRun"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postDataWarehouseDatabases: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Not a MariaDB system schema; unique in the warehouse; at most 10 databases per account. */
                    name: string;
                    label?: string;
                };
            };
        };
        responses: {
            /** @description Queued: the pending database and the warehouse state */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["WarehouseDatabasePending"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteDataWarehouseDatabasesById: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Queued: the database is being dropped */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        database: {
                            id: number;
                            /** @enum {string} */
                            state: "dropping";
                        };
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDashboards: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description dashboards[] + meta */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        dashboards: components["schemas"]["DashboardCard"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postDashboards: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DashboardModelInput"];
            };
        };
        responses: {
            /** @description dashboard */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        dashboard: components["schemas"]["Dashboard"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDashboardsByUid: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Dashboard uid (from GET /dashboards). */
                uid: components["parameters"]["uid"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description dashboard */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        dashboard: components["schemas"]["Dashboard"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    putDashboardsByUid: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Dashboard uid (from GET /dashboards). */
                uid: components["parameters"]["uid"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DashboardModelInput"];
            };
        };
        responses: {
            /** @description dashboard */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        dashboard: components["schemas"]["Dashboard"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    deleteDashboardsByUid: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Dashboard uid (from GET /dashboards). */
                uid: components["parameters"]["uid"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description deleted */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        deleted: boolean;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postDashboardsByUidPanels: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Dashboard uid (from GET /dashboards). */
                uid: components["parameters"]["uid"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @enum {string} */
                    type: "timeseries" | "bar" | "stat" | "gauge" | "table" | "piechart";
                    title: string;
                    description?: string;
                    /** @description From /data/databases. */
                    database_id: number;
                    sql: string;
                    grid?: {
                        [key: string]: unknown;
                    };
                    options?: {
                        [key: string]: unknown;
                    };
                };
            };
        };
        responses: {
            /** @description panel + dashboard */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        panel: components["schemas"]["DashboardPanel"];
                        dashboard: components["schemas"]["Dashboard"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    putDashboardsByUidPanelsByKey: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Dashboard uid (from GET /dashboards). */
                uid: components["parameters"]["uid"];
                /** @description Panel key (from GET /dashboards/{uid}). */
                key: components["parameters"]["panelKey"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    [key: string]: unknown;
                };
            };
        };
        responses: {
            /** @description panel + dashboard */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        panel: components["schemas"]["DashboardPanel"];
                        dashboard: components["schemas"]["Dashboard"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    deleteDashboardsByUidPanelsByKey: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Dashboard uid (from GET /dashboards). */
                uid: components["parameters"]["uid"];
                /** @description Panel key (from GET /dashboards/{uid}). */
                key: components["parameters"]["panelKey"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description deleted + dashboard */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        deleted: boolean;
                        dashboard: components["schemas"]["Dashboard"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postDashboardsByUidPanelsByKeyData: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Dashboard uid (from GET /dashboards). */
                uid: components["parameters"]["uid"];
                /** @description Panel key (from GET /dashboards/{uid}). */
                key: components["parameters"]["panelKey"];
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description now-24h, now/d, now-1d/d, an ISO 8601 moment or epoch milliseconds; default: the dashboard's own range. */
                    from?: string;
                    to?: string;
                    variables?: {
                        [key: string]: unknown;
                    };
                    /** @description Snap the range and set the cache TTL as an auto-refreshing page would. */
                    refresh_s?: number;
                    /** @description Skip the cache (open runs are still shared). */
                    force?: boolean;
                    /** @default 10 */
                    wait_s?: number;
                };
            };
        };
        responses: {
            /** @description Rows (a cache hit, or the run settled within wait_s) */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PanelData"];
                };
            };
            /** @description Still running — call again; the same run is joined */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PanelData"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getDataRunsById: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description run */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["DataRun"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getJobs: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description jobs[] + meta */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        jobs: components["schemas"]["Job"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postJobs: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JobModelInput"];
            };
        };
        responses: {
            /** @description job */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        job: components["schemas"]["Job"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getJobsById: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Job id (from GET /jobs). */
                id: components["parameters"]["jobId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description job */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        job: components["schemas"]["Job"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    putJobsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Job id (from GET /jobs). */
                id: components["parameters"]["jobId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["JobModelInput"];
            };
        };
        responses: {
            /** @description job */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        job: components["schemas"]["Job"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    deleteJobsById: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Job id (from GET /jobs). */
                id: components["parameters"]["jobId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description deleted */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        deleted: boolean;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postJobsByIdRun: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Job id (from GET /jobs). */
                id: components["parameters"]["jobId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description run (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["JobRun"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getJobsByIdRuns: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path: {
                /** @description Job id (from GET /jobs). */
                id: components["parameters"]["jobId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description runs[] + meta */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        runs: components["schemas"]["JobRun"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getJobsRuns: {
        parameters: {
            query?: {
                type?: "all" | "job" | "pipeline";
                /** @description One status or a comma-separated list: queued, running, succeeded, failed, cancelled, skipped. */
                status?: string;
                /** @description Who or what started it: schedule, person, api, mcp, after_job, preview, dry_run. */
                launched?: string;
                /** @description Match the job or pipeline name. */
                q?: string;
                /** @description Only runs recorded at or after this moment. Unset means all of it. */
                from?: string;
                /** @description A date with no time means the whole of that day. */
                to?: string;
                job?: number;
                pipeline?: number;
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description runs[] + meta */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        runs: components["schemas"]["JobRun"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getJobsRunsById: {
        parameters: {
            query?: {
                wait_s?: number;
                /** @description Include the run and step logs (members who may run jobs only). */
                log?: boolean;
            };
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The run, settled */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["JobRun"];
                    };
                };
            };
            /** @description Still queued or running — call again */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["JobRun"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postJobsRunsByIdCancel: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description run (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["JobRun"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            429: components["responses"]["RateLimited"];
        };
    };
    getPipelines: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description pipelines[] + meta */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        pipelines: components["schemas"]["Pipeline"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postPipelines: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PipelineModelInput"];
            };
        };
        responses: {
            /** @description pipeline + compile */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        pipeline: components["schemas"]["Pipeline"];
                        compile: components["schemas"]["PipelineCompile"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getPipelinesById: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Pipeline id (from GET /pipelines). */
                id: components["parameters"]["pipelineId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description pipeline */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        pipeline: components["schemas"]["Pipeline"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    putPipelinesById: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Pipeline id (from GET /pipelines). */
                id: components["parameters"]["pipelineId"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PipelineModelInput"];
            };
        };
        responses: {
            /** @description pipeline + compile */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        pipeline: components["schemas"]["Pipeline"];
                        compile: components["schemas"]["PipelineCompile"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    deletePipelinesById: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Pipeline id (from GET /pipelines). */
                id: components["parameters"]["pipelineId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description deleted */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        deleted: boolean;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postPipelinesByIdCompile: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Pipeline id (from GET /pipelines). */
                id: components["parameters"]["pipelineId"];
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    model?: components["schemas"]["PipelineModelInput"];
                };
            };
        };
        responses: {
            /** @description the compile */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PipelineCompile"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postPipelinesByIdPreview: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Pipeline id (from GET /pipelines). */
                id: components["parameters"]["pipelineId"];
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description Only these files, plus the source views they need. Omit for the whole pipeline. */
                    files?: string[];
                    wait_s?: number;
                };
            };
        };
        responses: {
            /** @description The preview finished inside wait_s */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["JobRun"];
                    };
                };
            };
            /** @description Still going — poll GET /jobs/runs/{id} */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["JobRun"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postPipelinesByIdRun: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Pipeline id (from GET /pipelines). */
                id: components["parameters"]["pipelineId"];
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description Rebuild even the tables that would normally be upserted. */
                    full_refresh?: boolean;
                    wait_s?: number;
                };
            };
        };
        responses: {
            /** @description run (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        run: components["schemas"]["JobRun"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getPipelinesByIdRuns: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path: {
                /** @description Pipeline id (from GET /pipelines). */
                id: components["parameters"]["pipelineId"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description runs[] + meta */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        runs: components["schemas"]["JobRun"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getWebhooks: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description webhooks[] with kind, url, events, active, failures, last_delivered_at, disabled_at, disabled_reason (failures | private_address), last_delivery {delivery_id, event, status, attempts, response_code, error, at} */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        webhooks: {
                            [key: string]: unknown;
                        }[];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["RateLimited"];
        };
    };
    postWebhooks: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description generic = signed JSON; slack / teams = incoming-webhook payloads
                     * @default generic
                     * @enum {string}
                     */
                    kind?: "generic" | "slack" | "teams";
                    /**
                     * Format: uri
                     * @description https:// only
                     */
                    url: string;
                    events: ("deploy.succeeded" | "deploy.failed" | "backup.completed" | "restore.completed" | "site.down" | "site.up" | "incident.opened" | "incident.resolved" | "domain.expiring" | "invoice.paid" | "invoice.payment_failed" | "job.succeeded" | "job.failed" | "job.report" | "mail.received")[];
                };
            };
        };
        responses: {
            /** @description webhook{id, kind, url, events, active, secret} */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        webhook: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    deleteWebhooksById: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description deleted */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        deleted?: boolean;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postWebhooksByIdTest: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Test event (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["QueuedAction"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getAccountAudit: {
        parameters: {
            query?: {
                /** @description ISO-8601 timestamp or Y-m-d (inclusive). */
                since?: string;
                /** @description ISO-8601 timestamp or Y-m-d (inclusive). */
                until?: string;
                /** @description Event family (prefix before the first dot). */
                family?: "login" | "security" | "session" | "portal" | "api" | "git" | "github" | "buy" | "order_request" | "billing" | "compliance" | "site" | "site_team" | "team" | "account" | "dns" | "mail" | "data" | "run" | "admin" | "operator";
                /** @description next_cursor from the previous page. */
                cursor?: number;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description data[] of {id, event, family, occurred_at (ISO-8601), actor{type: user|api_token|oauth_client, id, label}, ip, summary, metadata} + next_cursor (null at the end) */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            [key: string]: unknown;
                        }[];
                        next_cursor?: number | null;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getAccountInvoices: {
        parameters: {
            query?: {
                /** @description next_cursor from the previous page (the last invoice id). */
                cursor?: string;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description data[] of {id, number, date (ISO-8601), amount_cents, currency, status, url, pdf_url} + next_cursor (pdf_url is the invoice PDF, whatever paid it; the link expires, list again for a fresh one) */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: {
                            [key: string]: unknown;
                        }[];
                        next_cursor?: string | null;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["RateLimited"];
        };
    };
    getOrders: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description orders[] of {id, kind, state, status, quote, approve_url, expires_at, result} */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        orders: components["schemas"]["Order"][];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["RateLimited"];
        };
    };
    postOrders: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /**
                     * @description email decides between a new mail domain and more room on one; domain_registration only while registration is self-serve (the quote carries one_off_cents)
                     * @enum {string}
                     */
                    kind: "new_site" | "email" | "plan_change" | "staging" | "warehouse" | "data_limits" | "domain_registration";
                    /** @description new_site */
                    name?: string;
                    /** @description new_site (first plan) or plan_change */
                    plan?: string;
                    app?: string;
                    stack?: string;
                    /** @description new_site, email or domain_registration */
                    domain?: string;
                    /** @description email */
                    mailboxes?: number;
                    /** @enum {string} */
                    interval?: "monthly" | "annual";
                    /** @description staging */
                    site?: string;
                    /** @enum {string} */
                    tier?: "xs" | "s" | "m" | "l";
                    disk_blocks?: number;
                    /**
                     * @description data_limits
                     * @enum {string}
                     */
                    pack?: "standard" | "plus" | "max";
                    /** @description domain_registration: required true, once the customer was shown the registry terms for the TLD (registry_terms in GET /v1/domains/search and in the quote) and accepted them; they tick them again when approving */
                    accepted_terms?: boolean;
                };
            };
        };
        responses: {
            /** @description Proposed, awaiting approval */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Order"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getOrdersByOrder: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                order: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Order */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Order"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    deleteOrdersByOrder: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                order: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Order, now cancelled */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Order"];
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSitesBySlugSettings: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description settings */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        settings: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    putSitesBySlugEnvByKey: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
                key: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    value: string;
                    secret?: boolean;
                };
            };
        };
        responses: {
            /** @description env_created | env_updated */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        key: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    deleteSitesBySlugEnvByKey: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
                key: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description env_deleted */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        key?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    patchSitesBySlugRuntime: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    php_version?: string;
                    /** @enum {string} */
                    js_engine?: "node" | "bun";
                    node_version?: string;
                    bun_version?: string;
                    python_version?: string;
                    start_command?: string | null;
                };
            };
        };
        responses: {
            /** @description runtime_updating | unchanged (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    patchSitesBySlugBuild: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    install_command?: string | null;
                    build_command?: string | null;
                    test_command?: string | null;
                    run_migrations?: boolean;
                    staging_branch?: string | null;
                    use_defaults?: boolean;
                    /**
                     * @description Deploy trigger: push (default), release (only a pushed tag matching release_pattern) or manual (webhooks never deploy)
                     * @enum {string}
                     */
                    deploy_mode?: "push" | "release" | "manual";
                    /** @description Tag glob for release mode; empty means v* */
                    release_pattern?: string | null;
                };
            };
        };
        responses: {
            /** @description build_updated */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    patchSitesBySlugQueueWorker: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    enabled?: boolean;
                    workers?: number;
                    /** @enum {string} */
                    connection?: "database";
                };
            };
        };
        responses: {
            /** @description queue_worker_updated (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        message?: string;
                        queue_worker?: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getSignup: {
        parameters: {
            query?: {
                plan?: string;
                interval?: "monthly" | "annual";
                domain?: string;
                intent?: "move" | "connect" | "new";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description signups_open, signup_url, plans */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        signups_open: boolean;
                        signup_url: string;
                        trial_days?: number;
                        plans: {
                            [key: string]: unknown;
                        }[];
                    };
                };
            };
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugRedirects: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    from: string;
                    to: string;
                };
            };
        };
        responses: {
            /** @description redirect_created */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        from: string;
                        to: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    deleteSitesBySlugRedirects: {
        parameters: {
            query: {
                from: string;
            };
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description redirect_deleted */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        from?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugDomain: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    domain: string;
                    /**
                     * @description Only when the site already has a domain
                     * @enum {string}
                     */
                    mode?: "redirect" | "serve";
                };
            };
        };
        responses: {
            /** @description connected | needs_portal | queued (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @enum {string} */
                        status: "connected" | "needs_portal" | "queued";
                        message: string;
                        continue_url?: string;
                        hold_hours?: number;
                        next?: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugDeploysByIdApprove: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description release_approved | unchanged (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        message?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugDeploysByIdDiscard: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description release_discarded | unchanged (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        message?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    postSitesBySlugDeploysByIdRollback: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Site slug (from GET /sites). */
                slug: components["parameters"]["slug"];
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description rollback_started | unchanged (queued). Replays of the same Idempotency-Key return this stored response with Idempotent-Replayed: true. */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    "Idempotent-Replayed": components["headers"]["Idempotent-Replayed"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        message?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getAccountTeam: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description members, invites */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        members: {
                            [key: string]: unknown;
                        }[];
                        invites: {
                            [key: string]: unknown;
                        }[];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["RateLimited"];
        };
    };
    getPeople: {
        parameters: {
            query?: {
                /** @description Case-insensitive search in first name, last name, name, email and job title. With 4 or more digits it also matches the phone numbers people chose to show, compared on digits only. */
                q?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description people */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        people: {
                            /** @description Null for a mailbox nobody has signed in to yet. */
                            id: number | null;
                            first_name: string | null;
                            last_name: string | null;
                            name: string;
                            /** Format: email */
                            email: string;
                            job_title: string | null;
                            /** @description Only when the person chose to show it to colleagues, or it is your own. */
                            phone: string | null;
                            /**
                             * @description Their team role; null for a mailbox user.
                             * @enum {string|null}
                             */
                            role: "owner" | "admin" | "billing" | "developer" | "viewer" | null;
                            role_label: string | null;
                            /** @description False for a personal mailbox whose person has not signed in yet. */
                            signed_in: boolean;
                        }[];
                        count: number;
                        /** @description True when more than 200 people match: search to narrow. */
                        truncated: boolean;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getMail: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description domains */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        domains: {
                            [key: string]: unknown;
                        }[];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["RateLimited"];
        };
    };
    getMailByDomain: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Registered domain name (from GET /domains). */
                domain: components["parameters"]["domain"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description domain */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        domain: {
                            [key: string]: unknown;
                        };
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getMailMailboxesByAddressApiKeys: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description The mailbox address (from GET /mail). */
                address: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description api_keys */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        mailbox: string;
                        api_keys: {
                            id?: string;
                            label?: string;
                            scopes?: ("send" | "read" | "write")[];
                            allowed_ips?: string[] | null;
                            expires_at?: string | null;
                            sending_paused?: boolean;
                            last_used_at?: string | null;
                            created_at?: string | null;
                            created_by?: string | null;
                            rotating?: boolean;
                            stops_at?: string | null;
                        }[];
                        /** Format: uri */
                        create_url?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteMailMailboxesByAddressApiKeysById: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                address: string;
                /** @description The key id from the list. */
                id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description revoked */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        mailbox?: string;
                        id?: string;
                        status: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    postMailByDomainVerify: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Registered domain name (from GET /domains). */
                domain: components["parameters"]["domain"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description verified */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        domain?: string;
                        verified: boolean;
                        message?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postMailApiSend: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Default: the mailbox. The mailbox or one of its aliases */
                    from?: string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    };
                    to?: (string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    })[];
                    cc?: (string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    })[];
                    bcc?: (string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    })[];
                    reply_to?: string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    };
                    subject?: string;
                    text?: string;
                    html?: string;
                    attachments?: {
                        filename: string;
                        /** @description base64 */
                        content: string;
                        content_type?: string;
                    }[];
                    /** @description Only: List-Unsubscribe, List-Unsubscribe-Post, X-Entity-Ref-ID, Auto-Submitted, Precedence, In-Reply-To, References */
                    headers?: {
                        [key: string]: string;
                    };
                };
            };
        };
        responses: {
            /** @description Accepted for delivery */
            202: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        /** @description Our queue id */
                        id?: string;
                        message_id: string;
                        from?: string;
                        recipients?: number;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            /** @description The account reached its monthly spend cap: sending with Email API keys is paused (error.reason usage_cap_reached, portal_url to raise the cap) */
            402: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["Error"];
                };
            };
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    getMailApiFolders: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description folders */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        folders: {
                            name?: string;
                            flags?: string[];
                        }[];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    getMailApiMessages: {
        parameters: {
            query?: {
                folder?: string;
                unseen?: boolean;
                since?: string;
                q?: string;
                message_id?: string;
                before?: number;
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description messages */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        folder?: string;
                        uidvalidity?: number;
                        total?: number;
                        messages: {
                            uid: number;
                            message_id?: string | null;
                            date?: string | null;
                            received_at?: string | null;
                            subject: string;
                            from?: {
                                [key: string]: unknown;
                            } | null;
                            to?: {
                                [key: string]: unknown;
                            }[];
                            cc?: {
                                [key: string]: unknown;
                            }[];
                            flags: string[];
                            size?: number;
                            has_attachments?: boolean;
                        }[];
                        next_before?: number | null;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getMailApiMessagesByUid: {
        parameters: {
            query?: {
                folder?: string;
            };
            header?: never;
            path: {
                /** @description The message's IMAP uid in the folder */
                uid: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description message */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        uid: number;
                        message_id?: string | null;
                        date?: string | null;
                        received_at?: string | null;
                        subject: string;
                        from?: {
                            [key: string]: unknown;
                        } | null;
                        to?: {
                            [key: string]: unknown;
                        }[];
                        cc?: {
                            [key: string]: unknown;
                        }[];
                        flags: string[];
                        size?: number;
                        has_attachments?: boolean;
                    } & {
                        text?: string | null;
                        html?: string | null;
                        attachments?: {
                            index?: number;
                            filename?: string | null;
                            content_type?: string;
                            size?: number;
                        }[];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    deleteMailApiMessagesByUid: {
        parameters: {
            query?: {
                folder?: string;
                expunge?: boolean;
            };
            header?: never;
            path: {
                /** @description The message's IMAP uid in the folder */
                uid: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description deleted */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        deleted?: boolean;
                        expunged?: boolean;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    patchMailApiMessagesByUid: {
        parameters: {
            query?: {
                folder?: string;
            };
            header?: never;
            path: {
                /** @description The message's IMAP uid in the folder */
                uid: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    seen?: boolean;
                    flagged?: boolean;
                };
            };
        };
        responses: {
            /** @description flags */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        uid?: number;
                        flags?: string[];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getMailApiMessagesByUidRaw: {
        parameters: {
            query?: {
                folder?: string;
            };
            header?: never;
            path: {
                /** @description The message's IMAP uid in the folder */
                uid: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The message */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "message/rfc822": string;
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    getMailApiMessagesByUidAttachmentsByIndex: {
        parameters: {
            query?: {
                folder?: string;
            };
            header?: never;
            path: {
                /** @description The message's IMAP uid in the folder */
                uid: number;
                index: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description The attachment */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/octet-stream": string;
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    postMailApiMessagesByUidMove: {
        parameters: {
            query?: {
                folder?: string;
            };
            header?: never;
            path: {
                /** @description The message's IMAP uid in the folder */
                uid: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    to: string;
                };
            };
        };
        responses: {
            /** @description moved */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        moved?: boolean;
                        to?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    postMailApiDrafts: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    /** @description Default: the mailbox. The mailbox or one of its aliases */
                    from?: string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    };
                    to?: (string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    })[];
                    cc?: (string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    })[];
                    bcc?: (string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    })[];
                    reply_to?: string | {
                        /** Format: email */
                        email: string;
                        name?: string;
                    };
                    subject?: string;
                    text?: string;
                    html?: string;
                    attachments?: {
                        filename: string;
                        /** @description base64 */
                        content: string;
                        content_type?: string;
                    }[];
                    /** @description Only: List-Unsubscribe, List-Unsubscribe-Post, X-Entity-Ref-ID, Auto-Submitted, Precedence, In-Reply-To, References */
                    headers?: {
                        [key: string]: string;
                    };
                };
            };
        };
        responses: {
            /** @description Saved */
            201: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        folder?: string;
                        uid?: number | null;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
            503: components["responses"]["Unavailable"];
        };
    };
    postDomainsByDomainDnssec: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Registered domain name (from GET /domains). */
                domain: components["parameters"]["domain"];
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": {
                    /** @description From the first, refused call */
                    confirm_token?: string;
                };
            };
        };
        responses: {
            /** @description dnssec_enabled | already_enabled | signed | dnssec_active */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        domain?: string;
                        ds?: string[];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            429: components["responses"]["RateLimited"];
            502: components["responses"]["UpstreamError"];
        };
    };
    getDomainsByDomainGlue: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description Registered domain name (from GET /domains). */
                domain: components["parameters"]["domain"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description glue[] of {host, ips} */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        domain?: string;
                        glue: {
                            [key: string]: unknown;
                        }[];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
            502: components["responses"]["UpstreamError"];
        };
    };
    putDomainsByDomainGlue: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Registered domain name (from GET /domains). */
                domain: components["parameters"]["domain"];
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": {
                    host: string;
                    ips: string[];
                };
            };
        };
        responses: {
            /** @description glue_set */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        domain?: string;
                        host?: string;
                        ips?: string[];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
            502: components["responses"]["UpstreamError"];
        };
    };
    deleteDomainsByDomainGlueByHost: {
        parameters: {
            query?: never;
            header?: {
                /** @description Client-chosen key (1-200 printable ASCII characters; a UUID is ideal). Same key + same request within 24 h replays the stored first response instead of acting again; same key + different request is a 409 idempotency_conflict. */
                "Idempotency-Key"?: components["parameters"]["IdempotencyKey"];
            };
            path: {
                /** @description Registered domain name (from GET /domains). */
                domain: components["parameters"]["domain"];
                host: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description glue_removed */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        status: string;
                        domain?: string;
                        host?: string;
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            409: components["responses"]["Conflict"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
            502: components["responses"]["UpstreamError"];
        };
    };
    getApps: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description apps with production/staging health */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["App"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
    getAppsByApp: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                /** @description App slug (from GET /apps). */
                app: components["parameters"]["app"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description App detail */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["App"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            429: components["responses"]["RateLimited"];
        };
    };
    getAppsByAppIncidents: {
        parameters: {
            query?: {
                /** @description Page size (default 20, max 100). */
                limit?: components["parameters"]["limit"];
                /** @description Opaque cursor from a previous response's meta.next_cursor. */
                cursor?: components["parameters"]["cursor"];
            };
            header?: never;
            path: {
                /** @description App slug (from GET /apps). */
                app: components["parameters"]["app"];
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Incidents */
            200: {
                headers: {
                    "X-Request-Id": components["headers"]["X-Request-Id"];
                    "X-RateLimit-Limit": components["headers"]["X-RateLimit-Limit"];
                    "X-RateLimit-Remaining": components["headers"]["X-RateLimit-Remaining"];
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        data: components["schemas"]["Incident"][];
                        meta: components["schemas"]["PageMeta"];
                    };
                };
            };
            401: components["responses"]["Unauthorized"];
            403: components["responses"]["Forbidden"];
            404: components["responses"]["NotFound"];
            422: components["responses"]["ValidationError"];
            429: components["responses"]["RateLimited"];
        };
    };
}
