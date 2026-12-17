# Setup

## Introduction

Prepare OCI Cloud Shell for Lab 2, then get an OpenAI API key. Both OpenAI routes use the same Codex setup.

Estimated time: 30 min

### Objectives

- Verify that Cloud Shell can reach the OpenAI API.
- Identify the OCI compartment where you will publish your exercises.
- Get an OpenAI API key through your organization or your own account.

### Prerequisites

- An OCI account or an assigned LiveLabs sandbox. If you are following along without OCI or API access, you can open the finished browser examples in Lab 2.

## Task 1: Verify Cloud Shell Access

1. In the OCI Console, open **Developer Tools** > **Cloud Shell**.
2. Open the **Network** menu and select **Public Network**. If the option is unavailable, ask your OCI administrator to grant access. [Cloud Shell networking](https://docs.oracle.com/en-us/iaas/Content/API/Concepts/cloudshellintro_topic-Cloud_Shell_Networking.htm)

    ![Cloud Shell Public Network](images/cloud-shell-public-network.png)

## Task 2: Prepare the OCI Compartment

Use an existing compartment for the lab or create one.

1. In the OCI Console, open **Identity & Security** > **Compartments**.

    ![Menu Compartment](images/compartment1.png)

2. If you need a compartment, click **Create Compartment**, name it **VIBE-AI**, and click **Create Compartment** again.

    ![Create Compartment](images/compartment2.png)

3. Open the compartment and record its OCID. Check that you can create private Object Storage buckets, upload and read objects, and create pre-authenticated requests in that compartment. Ask your OCI administrator for access if needed. [Object Storage IAM permissions](https://docs.oracle.com/en-us/iaas/Content/Security/Reference/objectstorage_security.htm)

Use the compartment OCID when Lab 2 asks where to publish.

Choose **Task 3** if your organization has an OpenAI API contract. Choose **Task 4** if you are setting up OpenAI API access yourself. Once you have your key, continue to Task 5.

## Task 3: Get an API Key Through Your Organization

1. Sign in to the [OpenAI API Platform](https://platform.openai.com/) with your work account.
2. Select your organization's API project for the lab. If you cannot see it, ask your OpenAI API administrator to add you. Confirm which model your project can use. [Managing OpenAI API projects](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform)
3. Open [API Keys](https://platform.openai.com/api-keys), check that the correct project is selected, and choose **Create new secret key**. Give the key a name such as **OCI LiveLabs**.
4. Copy the secret when it appears and save it in your organization's approved secret store. Continue to **Task 5**. [API key safety](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)

## Task 4: Get an API Key With Your Own Account

1. [Sign up for a free OpenAI account](https://platform.openai.com/signup), or sign in with your existing ChatGPT account.
2. Open [API billing](https://platform.openai.com/settings/organization/billing/overview) and check for available credits. API usage is billed separately from ChatGPT. If you have no API credits, set up API billing before making requests or use the browser examples in Lab 2. [OpenAI API billing](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform)
3. Open [API Keys](https://platform.openai.com/api-keys), select your project, and choose **Create new secret key**. Complete phone verification if prompted. Copy the secret when it appears and save it in a password manager. [OpenAI API quickstart](https://developers.openai.com/api/docs/quickstart)

## Task 5: Prepare to Use the Key in Lab 2

1. Have your OpenAI API key and OCI compartment OCID ready. Keep the key in secure storage until the setup script prompts for it.
2. In Lab 2, run `./setup_codex.sh` as shown there. Press **Enter** for the default OpenAI base URL and model, or enter the model ID your administrator supplied. Paste your secret at the hidden **API key** prompt.
3. You will need the OCI **compartment OCID** when you publish to Object Storage. The direct OpenAI endpoint requires no OCI Generative AI **project OCID**.

If your instructor uses OCI Generative AI instead, use the regional base URL, model ID, OCI API key, and Generative AI project OCID that they provide. The OCI Responses API requires the project OCID. [OCI Responses API](https://docs.oracle.com/en-us/iaas/Content/generative-ai/responses-api.htm)

**Please proceed to the [next lab](#next).**

## Acknowledgements

- **Author**
    - Marc Gueury, AI Agents Black Belt
    - Ilayda Temir, Generative AI Black Belt
