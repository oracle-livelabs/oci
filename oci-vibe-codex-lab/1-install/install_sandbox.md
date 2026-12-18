# Set Up Codex in OCI Cloud Shell

## Introduction

Install Codex CLI in OCI Cloud Shell, prepare an OCI compartment for publishing, and get the API credentials you will use in Lab 2.

Estimated time: 30 min

### Objectives

- Install Codex CLI in OCI Cloud Shell.
- Get an API key for your model provider.
- Prepare OCI access for publishing to a private Object Storage bucket.

### Prerequisites

An assigned LiveLabs sandbox with access to OCI Cloud Shell.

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

## Task 2: Prepare the OCI Compartment (Done for you)

Your LiveLabs sandbox already has a compartment and publishing permissions.

1. In the LiveLabs reservation, click **View Info**. Record your username and the compartment OCID.

    ![LiveLabs View Info](images/livelab-view-info.png)

2. In the OCI Console, open **Storage** > **Buckets**. Under **Applied Filters**, select your assigned compartment under **LiveLabs** using the username from your reservation.

    ![LiveLabs compartment filter](images/livelab-compartment1.png)
    ![Assigned LiveLabs compartment](images/livelab-compartment2.png)

Use the compartment OCID when Lab 2 asks where to publish.

If you use OpenAI, complete **Task 3** for organizational access or **Task 4** for your own account. Then continue to **Task 5**. If your instructor supplies credentials for OCI Generative AI or a compatible gateway, go directly to **Task 5**.

## Task 3: Get an API Key 

If you use OpenAI, complete **Choice 1** for organizational access or **Choice 2** for your own account. If your instructor supplies credentials, skip this task.

### Choice 1: Through Your Organization
1. Sign in to the [OpenAI API Platform](https://platform.openai.com/) with your work account.
2. Select your organization's API project for the lab. If you cannot see it, ask your OpenAI API administrator to add you. Confirm which model your project can use. [Managing OpenAI API projects](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform)
3. Open [API Keys](https://platform.openai.com/api-keys), check that the correct project is selected, and choose **Create new secret key**. Give the key a name such as **OCI LiveLabs**.
4. Copy the secret when it appears and save it in your organization's approved secret store. Continue to **Task 5**. [API key safety](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)

### Choice 2: Create your OpenAI account
1. [Sign up for a free OpenAI account](https://platform.openai.com/signup), or sign in with your existing ChatGPT account.
2. Open [API billing](https://platform.openai.com/settings/organization/billing/overview) and check for available credits. API usage is billed separately from ChatGPT. Set up API billing before making requests if your project has no available credits. [OpenAI API billing](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform)
3. Open [API Keys](https://platform.openai.com/api-keys), select your project, and choose **Create new secret key**. Complete phone verification if prompted. Copy the secret when it appears and save it in a password manager. [OpenAI API quickstart](https://developers.openai.com/api/docs/quickstart)

**Please proceed to the [next lab](#next).**

## Acknowledgements

- **Author**
    - Marc Gueury, AI Agents Black Belt
