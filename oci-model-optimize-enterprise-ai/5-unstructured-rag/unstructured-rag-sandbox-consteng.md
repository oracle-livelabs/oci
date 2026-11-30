# Lab 1: Unstructured RAG

## Introduction

In this lab, you create the unstructured retrieval source for the Seer Construction Intelligence assistant. Your environment already includes an Object Storage bucket with an Austin structural engineering specification in PDF format. You will create an OCI Enterprise AI project and unstructured vector store, then use a generated Cloud Shell helper to load the specification through the OCI Files and Vector Store Files APIs. The app will query the vector store through the OCI Enterprise AI Responses API and its built-in `file_search` tool. No data sync connector or data sync job is required.

Estimated Time: 15 minutes

> **Screenshots:** Some console images have been adapted to illustrate the Construction Engineering resource names. Use your reservation-specific compartment and bucket; example identifiers and timestamps are not values to copy.

### Objectives

In this lab, you will:

- Review the sandbox resource list
- Create the OCI Enterprise AI project
- Confirm the existing construction evidence bucket and structural engineering specification
- Create an unstructured vector store
- Load the seeded PDF using the generated helper and verify indexed retrieval
- Record the project OCID and Vector store ID for the sample app

## Task 1: Review the sandbox resource list

1. The sandbox environment has already provisioned the OCI foundation resources for this workshop. You will be able to see the OCIDs and other resource values in the sandbox environment alongside the login and tenancy information. We will use this information as we progress through the workshop.

    Open **View Login Info** to find the reservation's tenancy, region, compartment, and environment details. The example below shows only the tenancy-information panel; use your own reservation's values, not the example region.

    ![Reservation tenancy information with region and compartment fields](images/reservation-information-consteng.png)

2. When any task asks you to select a compartment, expand **LiveLabs** and select the reservation-specific child compartment named like `LL<reservation>-COMPARTMENT`. Do not select the parent **LiveLabs** compartment.

3. Use your favorite editor to create a simple worksheet for the values used by the sample app and OCI Enterprise AI tools. **Sandbox Resource List** below means the reservation's environment details, or its generated **Workshop resource list**. LiveLabs may shorten the Terraform labels; the aliases below refer to the same values.

    | Value | Where to get it | Later `.env` variable | Where value is needed |
    | --- | --- | --- | --- |
    | Workshop compartment OCID | Sandbox resource list | `OCI_GENAI_GUARDRAILS_COMPARTMENT_OCID` | `.env` |
    | Workshop region | Sandbox resource list | `OCI_ADB_MCP_REGION`, `OCI_ADB_MCP_PASSWORD_SECRET_REGION`, `OCI_GENAI_REGION` | `.env` |
    | Autonomous AI Database OCID | Sandbox resource list | `OCI_ADB_DATABASE_OCID` | `.env` |
    | Database Tools enrichment connection OCID | Sandbox resource list |  | Semantic Store configuration |
    | Database Tools query connection OCID | Sandbox resource list |  | Semantic Store configuration |
    | CONSTRUCTION_ENGINEERING password secret OCID | Generated sample app `.env` or Launch helper | `OCI_ADB_MCP_PASSWORD_SECRET_OCID` | `.env` |
    | Project OCID | Project created in this lab | `OCI_GENAI_PROJECT_OCID` | `.env` |
    | Unstructured Vector store ID | Vector store created in this lab | `OCI_GENAI_VECTOR_STORE_IDS` | `.env` |
    | Structured semantic store OCID | Semantic Store lab | `OCI_GENAI_SEMANTIC_STORE_OCID` | `.env` |
    | Configured sample app PAR | Sandbox resource list |  | Build path download |
    | Launch helper PAR | Sandbox resource list |  | Shared ingestion and Launch helper download |
    | OCI config file path | Build path | `OCI_CONFIG_FILE` | `.env` |
    | OCI config profile | Build path | `OCI_CONFIG_PROFILE` | `.env` |

    Copy the following worksheet into your text file. Fill in the values available in the Sandbox Resource List. Add the project and vector-store identifiers after creating those resources. The same workshop region fills all three region entries.

    **Match labels, not variable names:** **Workshop compartment OCID** (or **Compartment OCID**) supplies `OCI_GENAI_GUARDRAILS_COMPARTMENT_OCID`; **Workshop region** (or **Region**) supplies all three region variables (use the identifier such as `us-ashburn-1`, not the display name); and **AI Lakehouse Autonomous Database OCID** (or **ADB OCID**) supplies `OCI_ADB_DATABASE_OCID`. **Database Tools Enrichment connection OCID** and **Database Tools Query connection OCID** may be shortened to **DB Tools Enrichment Connection OCID** and **DB Tools Query Connection OCID**. They go into the two connection fields in Lab 2, not the worksheet's application-secret field. **Configured sample app PAR** (or **Sample App PAR**) is `CONFIGURED_SAMPLE_APP_PAR` for Build; **Launch helper PAR** is `LAUNCH_HELPER_PAR` for shared ingestion and Launch. These application variable names will not appear verbatim in the resource list.

    **Both paths:** Use the generated workshop helper in Cloud Shell for ingestion in this lab. It already contains the pre-provisioned values. Enter the project and unstructured vector store IDs once; the helper retains them for the recommended Lab 3A Launch path, which asks for the semantic store OCID created in Lab 2. Optional Lab 3B Build uses the same identifiers in its local `.env`. OCI config file and profile entries apply only to Build.

    > **Important:** The resource list may show only the **Admin Password Secret OCID**. This is not the application schema secret. The configured sample app and Launch helper already contain the secret for the `CONSTRUCTION_ENGINEERING` database user. Preserve that generated value; do not replace it with the ADMIN secret or copy the secret password into your worksheet.

    ```
    <copy>
    (Sandbox Resource List)     OCI_GENAI_GUARDRAILS_COMPARTMENT_OCID=
    (Sandbox Resource List)     OCI_ADB_MCP_REGION=
    (Sandbox Resource List)     OCI_ADB_MCP_PASSWORD_SECRET_REGION=
    (Sandbox Resource List)     OCI_GENAI_REGION=
    (Sandbox Resource List)     OCI_ADB_DATABASE_OCID=
    (Generated configuration)  OCI_ADB_MCP_PASSWORD_SECRET_OCID=
    (OCI Gen AI)                OCI_GENAI_PROJECT_OCID=
    (OCI Gen AI)                OCI_GENAI_VECTOR_STORE_IDS=
    (OCI Gen AI)                OCI_GENAI_SEMANTIC_STORE_OCID=
    (Sandbox Resource List)     CONFIGURED_SAMPLE_APP_PAR=
    (Sandbox Resource List)     LAUNCH_HELPER_PAR=
    (Sample Application Lab)    OCI_CONFIG_FILE=
    (Sample Application Lab)    OCI_CONFIG_PROFILE=

    </copy>
    ```

    As we progress through the following tasks and labs, you will fill in the missing values that we will use for the sample app in a later lab.

    This is a notes worksheet, not an executable script or a replacement `.env`. Preserve the `.env` generated for Build and add only the missing lab-created identifiers there. A PAR is a temporary download URL, not a resource OCID; do not publish or share it outside your reservation.

## Task 2: Create the OCI Enterprise AI project

OCI Generative AI projects organize conversations and responses under a shared set of settings. In a project, you define data retention periods, enable long-term memory, and enable short-term memory compaction.

When an application makes API requests against the OCI Enterprise AI service's responses/conversations APIs, referencing the project in the API call tells the service to use the configuration defined in the project for this call.

Each project supports separate lifecycle and compliance boundaries. Reference the project OCID in API and SDK calls to apply project settings at runtime.

1. Make sure to select the sandbox region if it is not selected by default.

1. In the Console navigation menu, go to **Analytics & AI**, then **Generative AI**.

1. Under **Generative AI**, select **Projects**.

    > **Console navigation:** If the overview does not show **Projects**, select **Applications** and expand the left navigation. Select **Projects** there. Use the same navigation to reach **Vector stores** in Task 4 and Lab 2.

    ![Generative AI projects list](images/generative-ai-projects.png)

1. Make sure that your reservation-specific child compartment is selected in **Applied filters**.

1. Click **Create project**.

1. Enter the following values:

    ```text
    Name: seer-construction
    Description: Seer Construction Intelligence project
    Compartment: <workshop-compartment>
    ```

    Use the reservation-specific child compartment from your sandbox resource list.

    ![Create the Seer Construction Intelligence project](images/create-project-basic-information-review-consteng.jpg)

1. Observe the response and conversation retention for the workshop.

    For this workshop we will leave those values at their default values, but this setting can be configured to control how long the system will retain responses and conversations sent over the Responses and Conversations APIs.

    ![Project data retention options](images/project-data-retention.png)

1. Click **Create**.

1. Open the project, copy the project OCID, and record it as the value for `Project OCID` in your text file.

    ![Copy the Seer Construction project OCID](images/copy-project-ocid-consteng.png)

## Task 3: Confirm the construction evidence bucket

The sandbox already includes the Object Storage bucket that stores the source document for unstructured retrieval. The helper reads the exact seeded PDF from this bucket; you do not need to download the PDF to your computer or upload it manually to Cloud Shell.

1. In the Console navigation menu, go to **Storage**, then **Buckets**.

2. Select the reservation-specific child compartment from your sandbox resource list.

3. Open the bucket named in your sandbox resource list.

    Look for **Seer Construction Group evidence bucket**. Do not confuse the bucket name with **Evidence base URI** (`oci://...`), a download PAR, or the vector store that you create next.

4. Click the **Objects** tab.

5. Confirm that the bucket contains `austin_structural_engineering_specification.pdf`.

    ![Construction evidence bucket containing the Austin structural engineering specification](images/bucket-object-list-consteng-validation.png)

## Task 4: Create the unstructured vector store

The unstructured vector store scans files, splits them into chunks, embeds the chunks for semantic search, and stores the results. The construction assistant can use the vector store content to answer user questions.

1. In the Console navigation menu, go to **Analytics & AI**, then **Generative AI**.

2. Select **Vector stores**.

3. Click **Create vector store**.

4. Enter the following values:

    ```text
    Name: seer-construction-evidence
    Description: Construction specifications and governed project evidence
    ```

    - Select the reservation-specific child compartment from your sandbox resource list.
    - Under **Data source type**, select **Unstructured data**.

    ![Create the construction evidence vector store](images/create-vector-store-review-consteng.jpg)

5. Click **Create**.

6. Wait for the vector store to appear in the list, then open it. An empty vector store can remain **In progress** until its first ingestion finishes. Continue with the ingestion helper in Task 5; the final readiness check follows file ingestion.

    If the helper reports that the store is not yet usable, allow provisioning to finish and rerun the same helper command. Do not delete and recreate the store for a transient readiness error. **Completed** with zero files is not ingestion readiness; the PDF and retrieval checks still follow.

7. Open the vector store details page.

    ![Construction evidence vector store before ingestion](images/vector-store-details-consteng.png)

8. Copy the **Vector store ID** and record it as `Unstructured vector store ID` (`OCI_GENAI_VECTOR_STORE_IDS`). It starts with `vs_`; the remainder depends on your assigned region. Do not copy a connector, data-sync, or semantic-store OCID.

## Task 5: Ingest the PDF with the workshop helper

The helper retrieves the supplied PDF from Object Storage using your workshop-user session. It uploads the document to the OCI Files API, attaches the resulting file to your vector store, and waits while OCI parses, chunks, and embeds it. This direct path does not create a connector or require a separate sync job.

1. Open **Developer tools** (the terminal icon near the top right of the OCI Console), then select **Cloud Shell**, not **Code Editor**. Wait for the terminal prompt. Use Cloud Shell for this shared step whether you plan to choose Launch or optional Build later.

    ![Open Cloud Shell from Developer tools](../7-sample-application/images/open-cloud-shell-menu-consteng.jpg)

    Cloud Shell can run in the tenancy home region while your workshop uses a different region. The helper targets your reservation's region explicitly. It reuses your signed-in user session; do not enter an API key, password, or auth token.

2. Copy **Launch helper PAR** (also shown as **Launch Helper PAR**) from LiveLabs Environment Details. Despite its existing label, this generated helper now supports both ingestion and Launch. Replace the placeholder with your current reservation's complete URL:

    ```bash
    <copy>
    curl -fL '<launch-helper-par>' -o launch-container-instance.sh
    chmod 700 launch-container-instance.sh
    </copy>
    ```

    Use the helper PAR, not **Sample App PAR**, which downloads the full Python source for optional Lab 3B Build. The evidence bucket, namespace, PDF filename/checksum, region, and compartment are already configured. Do not share the PAR outside your reservation.

3. Start ingestion:

    ```bash
    <copy>
    ./launch-container-instance.sh --ingest
    </copy>
    ```

4. Enter the **project OCID** from Task 2 and the **unstructured vector store ID** (`vs_...`) from Task 4 when prompted. The project must be **Active** in your assigned region and compartment. The semantic store does not exist yet and is not needed for ingestion.

5. Wait for the helper to report **PDF ingestion: completed** and confirm that the PDF is searchable for `AUS-BANK-01`. It prints the two application assignments below with your actual values. Keep them for the worksheet and optional Build configuration:

    ```text
    OCI_GENAI_PROJECT_OCID=<your-project-ocid>
    OCI_GENAI_VECTOR_STORE_IDS=<your-vector-store-id>
    ```

    The helper saves identifiers and ingestion progress in a reservation-specific file in your Cloud Shell home directory, not credentials. Keep the shell/helper for Lab 3A. Repeating the same `--ingest` command resumes recorded work without uploading another copy after a successful upload. If an upload's outcome is uncertain, the helper stops and asks for facilitator assistance rather than blindly retrying a write.

6. Return to your vector store in the Console. In **Files**, confirm that `austin_structural_engineering_specification.pdf` completed. The store must be **Completed**, its completed-file count must be at least `1`, and the helper must have verified matching search passages. No **Succeeded** sync-job badge is needed for this direct-ingestion path.

    ![Completed construction vector store with one processed PDF](images/processed-file-count-consteng.png)

7. To check the last ingestion status without uploading anything, run:

    ```bash
    <copy>
    ./launch-container-instance.sh --status
    </copy>
    ```

    If processing or search indexing is still pending, rerun `--ingest` after a short wait to resume verification. If the helper reports an authorization failure, checksum mismatch, uncertain write, or failed file, keep the printed request/file IDs and ask the facilitator. Do not recreate stores, add IAM policies, or run duplicate uploads to work around an error.

The vector store now contains the seeded PDF, processed by OCI for file search. The helper transfers and verifies the document; OCI performs parsing, chunking, and embedding. Object Storage remains the governed source. Data sync connectors are an alternative for ongoing source synchronization, but this workshop uses direct ingestion of its fixed PDF.

You may now **proceed to the next lab**.

## Learn More

- [Managing Object Storage buckets](https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/managingbuckets.htm)
- [Uploading objects to Object Storage](https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/managingobjects.htm)
- [OCI Generative AI QuickStart for vector stores and file search](https://docs.oracle.com/en-us/iaas/Content/generative-ai/get-started-agents.htm)
- [OCI Files API](https://docs.oracle.com/en-us/iaas/Content/generative-ai/files.htm)
- [OCI Vector Store Files API](https://docs.oracle.com/en-us/iaas/Content/generative-ai/vector-store-files.htm)

## Acknowledgements

- **Author** — Julien Lehmann - Product Marketing Manager, Yanir Shahak - Senior Principal Software Engineer
- **Contributors** — Oracle LiveLabs Platform Team
- **Last Updated By/Date** — Eli Schilling, November 2026
