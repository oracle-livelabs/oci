# Lab 3A: Launch the Sample Application

## Introduction

In this path, you launch the pre-built Seer Construction Intelligence application on OCI Container Instances. You connect the project and both vector stores created in Labs 1 and 2, while OCI supplies short-lived resource-principal credentials to the running container. No API key, private key, or auth token is stored in the image.

**Recommended for instructor-led events:** choose this Launch path for a streamlined experience without local Python setup or code editing. After launching, skip optional Lab 3B and continue directly to Labs 4 through 6. Both application paths use the same OCI Enterprise AI capabilities.

Optional **Lab 3B: Build** is recommended after the live event for code-level exploration. Your LiveLabs **Environment Details** include **Sample App PAR**, a link to the full source and generated configuration. Download it before your reservation expires; running it later still requires active OCI resources and valid credentials.

Estimated Time: 15 minutes

### Objectives

- Review managed deployment options for OCI Enterprise AI applications
- Launch the pre-built application with the generated helper
- Confirm specification search and governed construction-data retrieval
- Verify application health and resource-principal authentication

### Prerequisites

- The OCI Enterprise AI project OCID from Lab 1
- The completed unstructured vector store ID from Lab 1 (starts with `vs_`)
- The active semantic store OCID from Lab 2
- The generated helper downloaded in Lab 1 (available from **Launch helper PAR** in the Sandbox Resource List)

## Task 1: Review the deployment choice

OCI Generative AI Hosted Applications provide a managed runtime for containerized agentic applications. An application centralizes autoscaling, networking, managed storage, environment configuration, authentication, and logging. Versioned deployments reference container images in OCIR, and the active deployment serves requests through an OCI-managed application endpoint. This is a strong production option when teams want OCI to operate and scale their packaged agent runtime.

For this workshop, you use OCI Container Instances because it provides a simple, isolated deployment for each learner and scales cleanly across concurrent workshop participants. The generated helper keeps the learning experience focused on OCI Enterprise AI retrieval, governed data, model routing, and guardrails rather than deployment administration. The architecture still uses an OCI-hosted application, resource-principal authentication, OCI Enterprise AI tools, and no long-lived credentials in the image. The public OCIR repository contains application code only, while Terraform injects the pre-created database, Vault, region, image, subnet, and sizing values into the helper.

## Task 2: Confirm readiness

1. Confirm that the Lab 1 helper reported verified PDF retrieval, the unstructured vector store is **Completed**, and `austin_structural_engineering_specification.pdf` is completed in its **Files** tab. The processed file count must be greater than zero; no data sync connector or sync job is required.

2. Confirm that `seer-construction-semantic` is **Active** and semantic enrichment completed successfully.

3. Keep the semantic store OCID available. The helper retains the project and unstructured vector store identifiers entered in Lab 1, so normally only the new semantic store OCID is requested. Keep your worksheet as a backup: if local helper state is unavailable, Launch asks for all three identifiers.

4. The LiveLabs public subnet must permit inbound TCP traffic on port `8080` and outbound access to the supplied OCIR image and workshop OCI endpoints. This is a pre-provisioned prerequisite, not a request to create a network or change IAM. The workshop uses subnet security lists, not a network security group. If you cannot inspect networking or the prerequisite is missing, ask the facilitator; do not modify the sandbox policies or network.

## Task 3: Reuse and inspect the generated helper

1. In the OCI Console, confirm the workshop region in the top navigation. Open **Developer tools** (the terminal icon near the top right), then select **Cloud Shell**, not **Code Editor**. Wait for the terminal prompt before entering commands.

    ![Open Cloud Shell from the OCI Console Developer tools menu](images/open-cloud-shell-menu-consteng.jpg)

    Cloud Shell may display the tenancy home region as its **session region**. That is where the shell runs, not necessarily where your workshop resources run. Preserve the helper's workshop `REGION` value; its OCI commands target that region. If Cloud Shell itself reports an authorization error, contact the workshop facilitator rather than changing IAM policies.

2. Reuse `launch-container-instance.sh` downloaded in Lab 1. If the file is missing, copy **Launch helper PAR** (also shown as **Launch Helper PAR**) from your current reservation's Sandbox Resource List and download it again with the commands below. Skip this download when the file already exists. This is the shell-script download, not **Sample App PAR**, which contains the full source for optional Build. PARs expire; do not share them publicly.

    ```bash
    <copy>
    curl -fL '<launch-helper-par>' -o launch-container-instance.sh
    chmod 700 launch-container-instance.sh
    </copy>
    ```

3. Read the helper usage, then check the saved ingestion status. Neither command creates a Container Instance or uploads another PDF.

    ```bash
    <copy>
    ./launch-container-instance.sh --help
    ./launch-container-instance.sh --status
    </copy>
    ```

    The compartment, evidence source, public subnet, Construction Engineering database and Vault secret OCID, region, public OCIR image URL, port `8080`, and resource sizing come from Terraform. Saved state contains resource identifiers, not credentials. If no ingestion is recorded after changing Cloud Shell sessions, verify the completed PDF in the Console and retain your worksheet's three IDs for the Launch prompts; do not upload another copy just to rebuild local state.

    **Launch image** in the generated resource list may appear as **Image URL** in LiveLabs. It is the registry address used to pull the container, not the browser URL for the running app. Preserve the helper's generated regional image value; a public repository needs no learner OCIR login, but the subnet must still be able to reach that registry.

## Task 4: Launch Seer Construction Intelligence

1. Run the helper.

    ```bash
    <copy>
    ./launch-container-instance.sh --launch
    </copy>
    ```

2. Paste the semantic store OCID when prompted. The Lab 1 project and unstructured store IDs are reused automatically when saved state is available; otherwise enter those two worksheet values as well.

3. Wait for the Container Instance to reach **ACTIVE**. The helper prints the Container Instance OCID and application URL. Rerunning the same launch configuration resumes its recorded instance rather than creating a duplicate. If the recorded instance failed or was deleted, ask the facilitator to inspect it before attempting another deployment.

    The instance uses 1 OCPU and 4 GB of memory. `OCI_AUTH_MODE=resource_principal` tells the OCI SDK and OCI Generative AI authentication helper to use credentials injected and rotated by OCI.

## Task 5: Validate the application

1. In Cloud Shell, find the **Application URL** printed at the end of the helper's successful launch output, after the Container Instance reaches **ACTIVE**. Copy the complete `http://<public-ip>:8080/` address and open it in a new browser tab. This is not the OCIR **Image URL** or either download PAR from the Sandbox Resource List. Keep Cloud Shell open so you can return to the output.

    ![Application URL in the successful Cloud Shell launch output](images/launch-application-url-consteng.jpg)

    If the page is not ready immediately, wait 30 seconds and refresh. The Gradio application responds on port `8080`. If no application URL was printed, inspect the helper's error before retrying; do not launch a duplicate instance.

    This is a temporary training endpoint using HTTP without an application sign-in, not a production-hardened deployment. Use only the seeded construction data and supplied synthetic image. Do not upload private documents or enter credentials into the chat.

    ![Seer Construction Intelligence application](images/seer-gradio-home-consteng.png)

2. Select **Specification requirements** under **Try a prompt**, then submit the inserted prompt.

3. Confirm that the answer is grounded in the ingested Austin structural engineering specification.

4. Select **Supplier recommendation**, then submit the inserted prompt.

5. Confirm that the answer uses the governed semantic-store and ADB MCP path and identifies supporting evidence rather than inventing approvals.

6. Open **Runtime configuration** from the right side of the application. Confirm that **Specification search** and **Governed project data** are enabled. Keep **Model routing** and **Prompt-injection protection** disabled for the baseline.

    ![Seer Construction Intelligence runtime configuration](images/seer-gradio-config-consteng.png)

    The metrics strip below the conversation records the last submission's selected model, app response time, reported input/output tokens, and Responses API call count. **Primary model** and **Text model** in the panel are configured candidates; only the selected model handles a given Responses API request. Lab 4 explains how to compare these results. If the metrics are unavailable, do not interpret them as zero usage.

If either test fails, recheck the three entered resource identifiers and the readiness states from Task 2. You do not need to replace the Container Instance to enable the capabilities in Labs 4 and 5.

Proceed directly to **Lab 4: Model Optimization** and follow the Launch instructions. **Skip optional Lab 3B during the instructor-led event.** Keep the application open. You can download the full Build source from **Sample App PAR** in Environment Details for later exploration, before the reservation expires.

## Learn More

- [OCI Generative AI Hosted Applications and Deployments](https://docs.oracle.com/en-us/iaas/Content/generative-ai/applications-deployments.htm)
- [Overview of OCI Container Instances](https://docs.oracle.com/en-us/iaas/Content/container-instances/overview-of-container-instances.htm)
- [OCI Generative AI IAM-based authentication](https://docs.oracle.com/en-us/iaas/Content/generative-ai/oci-genai-auth.htm)
- [OCI Generative AI application deployment permissions](https://docs.oracle.com/en-us/iaas/Content/generative-ai/deploy-permissions.htm)

## Acknowledgements

- **Author** — Eli Schilling, Technical Engagement Services, Oracle
- **Contributors** — Oracle LiveLabs Platform Team
- **Last Updated By/Date** — Eli Schilling, November 2026
