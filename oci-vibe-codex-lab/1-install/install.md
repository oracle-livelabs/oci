# Set Up Codex in OCI Cloud Shell

## Introduction

Install Codex CLI in OCI Cloud Shell, prepare an OCI compartment for publishing, and get the API credentials you will use in Lab 2.

Estimated time: 30 min

### Objectives

- Install Codex CLI in OCI Cloud Shell.
- Get an API key for your model provider.
- Prepare OCI access for publishing to a private Object Storage bucket.

### Prerequisites

An OCI account with access to OCI Cloud Shell.

## Task 1: Open OCI Cloud Shell and Install Codex

1. In the OCI Console, open **Developer Tools** > **Cloud Shell**.
2. Open the **Network** menu and select **Public Network**. If the option is unavailable, ask your OCI administrator to grant access. [Cloud Shell networking](https://docs.oracle.com/en-us/iaas/Content/API/Concepts/cloudshellintro_topic-Cloud_Shell_Networking.htm)

    ![Cloud Shell Public Network](images/cloud-shell-public-network.png)

3. Install Codex CLI. If prompted to start Codex now, press **Enter** to accept **No**.

    ````
    <copy>
    curl -fsSL https://chatgpt.com/codex/install.sh | sh
    export PATH="$HOME/.local/bin:$PATH"
    codex --version
    </copy>
    ````

Continue to Task 2 to prepare the compartment.

## Task 2: Prepare the OCI Compartment

Use an existing compartment for the lab or create one.

1. In the OCI Console, open **Identity & Security** > **Compartments**.

    ![Menu Compartment](images/compartment1.png)

2. If you need a compartment, click **Create Compartment**, name it **VIBE-AI**, and click **Create Compartment** again.

    ![Create Compartment](images/compartment2.png)

3. Open the compartment and record its OCID. Check that you can create private Object Storage buckets, upload and read objects, and create pre-authenticated requests in that compartment. Ask your OCI administrator for access if needed. [Object Storage IAM permissions](https://docs.oracle.com/en-us/iaas/Content/Security/Reference/objectstorage_security.htm)

Use the compartment OCID when Lab 2 asks where to publish.

If you use OpenAI, complete **Task 3** for organizational access or **Task 4** for your own account. Then continue to **Task 5**. If your instructor supplies credentials for OCI Generative AI or a compatible gateway, go directly to **Task 5**.

## Task 3: Get an API Key Through Your Organization

1. Sign in to the [OpenAI API Platform](https://platform.openai.com/) with your work account.
2. Select your organization's API project for the lab. If you cannot see it, ask your OpenAI API administrator to add you. Confirm which model your project can use. [Managing OpenAI API projects](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform)
3. Open [API Keys](https://platform.openai.com/api-keys), check that the correct project is selected, and choose **Create new secret key**. Give the key a name such as **OCI LiveLabs**.
4. Copy the secret when it appears and save it in your organization's approved secret store. Continue to **Task 5**. [API key safety](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)

## Task 4: Get an API Key With Your Own Account

1. [Sign up for a free OpenAI account](https://platform.openai.com/signup), or sign in with your existing ChatGPT account.
2. Open [API billing](https://platform.openai.com/settings/organization/billing/overview) and check for available credits. API usage is billed separately from ChatGPT. Set up API billing before making requests if your project has no available credits. [OpenAI API billing](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform)
3. Open [API Keys](https://platform.openai.com/api-keys), select your project, and choose **Create new secret key**. Complete phone verification if prompted. Copy the secret when it appears and save it in a password manager. [OpenAI API quickstart](https://developers.openai.com/api/docs/quickstart)

## Task 5: Prepare to Use the Key in Lab 2

1. Have your provider’s API key and OCI compartment OCID ready. Keep the key in secure storage until the setup script prompts for it.
2. In Lab 2, run `./setup_codex.sh` and follow the prompts for your provider. The default configuration uses the OpenAI API. For a compatible gateway, use the base URL, key, and model ID from your instructor.
3. For OCI Generative AI, have the base URL for your project region, model ID, OCI Generative AI API key, and **project OCID** ready. Lab 2 checks that the regions match before asking for your API key. Use the separate OCI **compartment OCID** when you publish to Object Storage. [OCI Responses API](https://docs.oracle.com/en-us/iaas/Content/generative-ai/responses-api.htm)

**Please proceed to the [next lab](#next).**

## Acknowledgements

- **Author**
    - Marc Gueury, AI Agents Black Belt
