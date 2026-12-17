# Setup

## Introduction

In this lab, you will prepare OCI Cloud Shell and Object Storage for the Codex exercises in Lab 2. The default model provider is OpenAI. If you use OCI Generative AI, you will also prepare a project and an API key for the OCI Responses API.

Estimated time: 30 min

### Objectives

- Verify that you can use OCI Cloud Shell with Public Network access.
- Identify the compartment for publishing to a private Object Storage bucket.
- Prepare OCI Generative AI access if you choose that provider.

### Prerequisites

- An OCI account with access to Cloud Shell and permission to create a private bucket, upload and read objects, and create pre-authenticated requests in the lab compartment. [Object Storage permissions](https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingpreauthenticatedrequests.htm)
- An API key for your chosen provider. Your instructor may supply it. If you will create OCI Generative AI resources, use a supported region and ensure that your tenancy has sufficient credits. [OCI Responses API](https://docs.oracle.com/en-us/iaas/Content/generative-ai/responses-api.htm)
- Access to **Public Network** in OCI Cloud Shell. Open Cloud Shell and check the **Network** menu. If **Public Network** is unavailable, ask your administrator to grant access. [Cloud Shell networking](https://docs.oracle.com/en-us/iaas/Content/API/Concepts/cloudshellintro_topic-Cloud_Shell_Networking.htm)

    ![Cloud Shell Public Network](images/cloud-shell-public-network.png)

## Task 1: Prepare to save configuration settings

1. Copy the following template into a local text file. Fill in the settings as you complete the lab. Keep your API key and Hugging Face token in secure storage.

    ```
    <copy>
    List of ##VARIABLES##
    =====================
    COMPARTMENT_OCID=(SAMPLE) ocid1.compartment.oc1.xxxxxxx
    CLOUD_SHELL_REGION=(SAMPLE) eu-amsterdam-1
    OBJECT_STORAGE_NAME=(Set in Lab 2)

    Optional OCI Generative AI settings
    ===================================
    GENAI_REGION=(SAMPLE) eu-frankfurt-1
    GENAI_BASE_URL=(SAMPLE) https://inference.generativeai.eu-frankfurt-1.oci.oraclecloud.com/openai/v1
    GENAI_PROJECT_OCID=(SAMPLE) ocid1.generativeaiproject.oc1.xxxxxxx
    GENAI_MODEL_ID=(SAMPLE) openai.gpt-6-astra
    GENAI_API_KEY_OCID=(SAMPLE) ocid1.generativeaiapikey.oc1.xxxxxxx
    GENAI_DAC_ENDPOINT_OCID=(SAMPLE) ocid1.generativeaiendpoint.oc1.xxxxxxx
    </copy>
    ```

## Task 2: Create a Compartment

Use an existing compartment for the lab or create one.

1. In the OCI Console, open **Identity & Security** > **Compartments**.

    ![Menu Compartment](images/compartment1.png)

2. To create a compartment, click **Create Compartment**, name it **VIBE-AI**, and click **Create Compartment** again.

    ![Create Compartment](images/compartment2.png)

3. Open the compartment and record its OCID as `COMPARTMENT_OCID`.

## Task 3: Create an API Key

If your instructor provided a key, use that key in Lab 2. For the default OpenAI endpoint or an instructor-provided gateway, use an API key for that endpoint. Complete the following steps only if you are using OCI Generative AI and need to create a key.

1. Select the region for OCI Generative AI and record it as `GENAI_REGION`. In the OCI Console, open **Analytics & AI** > **Generative AI**. Select the lab compartment.

    ![Generative AI in the OCI Console](images/api_key1.png)

2. Open **API Keys** and click **Create API key**.

    ![Create an API key](images/api_key2.png)

3. Name the key **api-key**. If prompted, name the two secrets **api-key1** and **api-key2**, and choose expiration dates that cover the lab. Click **Create**.

    ![API key settings](images/api_key3.png)

4. Copy one of the secrets to secure storage. Either secret can authenticate Codex in Lab 2. On the key details page, record the API key resource's OCID as `GENAI_API_KEY_OCID` for the policy step. [Creating an OCI Generative AI API key](https://docs.oracle.com/en-us/iaas/Content/generative-ai/create-api-key.htm)

## Task 4: Create a Policy

1. Verify that your Cloud Shell user has access to the lab compartment and can create buckets, upload and read objects, and create pre-authenticated requests. If you need access, ask your tenancy administrator to grant it in the lab compartment. [Object Storage IAM and pre-authenticated requests](https://docs.oracle.com/en-us/iaas/Content/Security/Reference/objectstorage_security.htm)
2. If you created an OCI Generative AI API key in Task 3, have your administrator grant that key access to the Responses API for the lab project. Use the key OCID you recorded in Task 3. [OCI Generative AI Quick Start Guide](https://docs.oracle.com/en-us/iaas/Content/generative-ai/get-started-agents.htm)

### OCI Generative AI project

If you use OCI Generative AI, open **Projects** and select the project your instructor provides. If you are setting up your own environment, create a project in the compartment your administrator has authorized. On the project's **How to use** tab, use the API key example to identify the project OCID and regional base URL. Record them as `GENAI_PROJECT_OCID` and `GENAI_BASE_URL`. Record a model that supports the Responses API for your setup as `GENAI_MODEL_ID`. You will use these settings in Lab 2. [Creating a project](https://docs.oracle.com/en-us/iaas/Content/generative-ai/create-project.htm) · [Using a project](https://docs.oracle.com/en-us/iaas/Content/generative-ai/use-project.htm)

## Task 5: Install a Dedicated AI Cluster (DAC) - Optional

Skip this task for the standard exercises. If you want to use a dedicated model with Codex, check that the model and region support the OCI Responses API, then use the model endpoint OCID as the model value in Lab 2. [OCI Responses API](https://docs.oracle.com/en-us/iaas/Content/generative-ai/responses-api.htm)

⚠️ This optional task starts a GPU for at least one hour, so it may cost several euros per hour. Do not forget to stop the DAC after testing.

We will follow this process: https://docs.oracle.com/en-us/iaas/Content/generative-ai/imported-models.htm

DAC-hosted models run on dedicated infrastructure in your tenancy. Use a DAC-hosted model when you need production-grade control over model hosting and inference. DACs provide several advantages:

- **Flexibility:** Import supported Hugging Face-format models from Hugging Face or Object Storage, test imported models with shorter commitments, choose fine-tuned or quantized versions, and right-size based on visible hardware specifications.
- **Isolation:** Run workloads on dedicated GPU resources inside your tenancy, which helps protect sensitive data, avoids shared-resource contention, and supports regulated workloads.
- **Predictable latency:** Dedicated infrastructure can provide more stable time-to-first-token and inference response times than shared model endpoints, especially for scaling production applications.
- **Fine-tuning support:** Host fine-tuned models alongside base models, run multiple fine-tuned models on a single cluster, and control model lifecycle and upgrade cadence.
- **Cost efficiency at scale:** For inference-heavy workloads, DACs can reduce effective price per token by keeping dedicated resources highly utilized and hosting multiple models on one cluster.
- **Deployment near data:** Deploy in supported OCI regions, including regulated regions where available, to support data residency, lower latency, and simpler security reviews.
- **Simplified management:** OCI manages the infrastructure while you manage model deployment, scaling, fine-tuning, and application integration.

Documentation: https://docs.oracle.com/en-us/iaas/Content/generative-ai/import-model-from-hugging-face.htm#top

### Limit Request
1. First, decide which model you want to import. New models are released each month. The best model for your use case depends on several factors, including cost, speed, and quality. See the [list of supported models](https://docs.oracle.com/en-us/iaas/Content/generative-ai/imported-models.htm).

2. Once you have chosen a model—for example, Google Gemma (`google/gemma-4-31b-it`)—you will see several compatible GPU shapes. If you already have sizing requirements in mind, choose a shape that meets them. Otherwise, start with a small shape for testing. Dedicated AI clusters (DACs) have a minimum commitment of one hour, so you can run a short test to evaluate the model. Use the Oracle Cost Estimator to estimate the cost.

    ![Compatible GPU shapes](images/limit-gemma-model.png)

3. If you choose H100x2, your tenancy administrator must first request a service limit increase.

4. In the OCI Console, click the **question mark (?)** at the top of the screen, then select **Request Limit Increase**.

    ![Request a limit increase](images/limit-request.png)

5. Complete the request as follows:

    - **Request Name:** H100 for DAC
    - **Description:** H100 for DAC
    - Click **Next**.
    - Under **Requested items**, click **Add**.
        - **Service:** Generative AI
        - Click **Next**.
        - **Limit:** `dedicated-unit-h100-count` – H100 Dedicated units count
        - Verify that you are requesting the increase for the correct region.

        ![Select the limit and region](images/limit-request2.png)

        - Enter **2** as the requested value.
        - Click **Save**.
    - Click **Next**.
    - Click **Submit**.

    Your limit increase request will then appear in the list. Wait for approval, or contact your Oracle representative for help expediting the approval process.

    ![Submitted limit increase request](images/limit-request3.png)

### Installation
1. Create a Hugging Face token.
    - Open https://huggingface.co/ in your browser.
    - Log in or sign up.
    - Go to Hugging Face / Settings / Access Tokens.
    - Click **Create new token**.
        ![Hugging face](images/hugging-face1.png)    
    - Use either a read token (easier) or, preferably for production, a fine-grained token scoped to the model repository.
    - Keep the token in secure storage for the import step.
        ![Hugging face](images/hugging-face2.png)    
2. In OCI Console, go to Analytics & AI / Generative AI / Imported models.
3. Click **Create Imported model**.
    ![imported model](images/imported-model1.png) 
4. Enter model metadata:
    - New models are added so quickly that the list may differ when you read this lab. Choose the model that best suits your needs. Here, we use this model from NVIDIA: https://docs.oracle.com/en-us/iaas/Content/generative-ai/imported-nvidia-models.htm
    - Name: **NVIDIA-Nemotron-3-Nano-30B-A3B-FP8**
    - Description (optional): **Imported directly from Hugging Face**
    - Vendor (optional): **NVIDIA**
    - Version (optional): **1.0**
5. In Import configuration:
    - Data source type: **HuggingFace**
    - Model ID: **nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-FP8**
    - HuggingFace Token: paste the token from secure storage
        ![dac](images/dac0.png)  
6. Click **Next**, then **Save**, and wait until the imported model is active. For this model, it takes about three minutes.
7. In the left-hand menu, go to **Dedicated AI clusters**.
8. Click **Create dedicated AI cluster**.
    - Name: **dac-vibe***
    - Base model: **nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-FP8**
    - Unit shape: **H100 X4** (or **H100 X2** if you accept slower performance)
    - Model replica: **1**
    ![dac](images/dac1.png)     
9. Wait until the DAC is active.
10. Go to **Endpoints**.
    ![dac](images/dac2.png) 
11. Click **Create endpoint**.
    - Name: **dac-endpoint***
    - Model: **NVIDIA-Nemotron-3-Nano-30B-A3B-FP8**
    - Click **Create**.
    ![dac](images/dac3.png)     
    - Open the endpoint, copy the endpoint OCID, and add it to your notes as ##GENAI_DAC_ENDPOINT_OCID##.
12. When the endpoint is active (which can take 15 minutes or more, depending on the model size), try it using **View in Playground** in the top-left corner. Try “tell me a joke” or “who are you?”
    ![dac](images/dac4.png) 


## Known Issue

- None

**Please proceed to the [next lab](#next).**

## Acknowledgements

- **Author**
    - Marc Gueury, AI Agents Black Belt
    - Ilayda Temir, Generative AI Black Belt
