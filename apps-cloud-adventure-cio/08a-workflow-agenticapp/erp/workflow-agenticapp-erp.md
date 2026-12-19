# Create an Agent Workflow for an Agentic App

## Introduction

AI Agent Studio for Fusion Applications is a comprehensive platform for creating, extending, deploying and managing AI Agents and Agent Teams across the enterprise. Oracle AI Agent Studio delivers easy-to-use tools, including advanced testing, robust validation, and built-in security, that helps Oracle Fusion Applications customers and partners create and manage AI agents. Leveraging the same technology that Oracle uses to create AI agents, Oracle AI Agent Studio enables users to easily extend pre-packaged agents and/or create new agents and then deploy and manage them.

### Objectives

Create an Agent Workflow that can be used in an Agentic App.  This lab will create a workflow that leverages Invoices from the Payables module in Oracle ERP Cloud.

In this activity you will use Oracle Fusion AI Agent Studio to
* Create an Agent Workflow from a pre-defined partially completed workflow.
* Review the pre-created workflow node that leverages the Policy document as code capability.
* Add Business Object and LLM nodes to retrieve AP Invoice transactions, apply policy and prepare data for the agentic app.

Estimated Time: 10-15 minutes

## Predefined Copy Blocks

![Alert Flat](../../gen-images/cautionflagextrasmalltransparent2.png)
****Please Note**** This adventure requires the entry of a User Prompt and an Output Specifications. To streamline typing and eliminate any typing errors, these are shown in-line in the guide below and also available in the copy blocks below.<br><br>
**User Prompt for Select Fields node**:
``` text
<details> <summary>Specifies the Invoice column attributes to be used in this workflow.</summary>
<copy>
Based on the output from {{$context.$nodes.GET_INVOICES.$output}}, extract a list of invoices with columns Invoice#, Business Unit Name, Supplier, Purchase Order Number, Invoice Amount, Approval Status and Invoice Date in the format of YYYY-MM-DD. 

Set riskLevel to "" for each Invoice

Set matchedPO to "No PO" for each invoice if Purchase Order Number is null or is blank

Set matchedPO to Purchase Order Number if Purchase Order Number is not null or is not blank
</copy>
</details>
```
**Output Specification for Select Fields node**:
```text
<details> <summary>Specifies the JSON Schema for data output.</summary>
<copy>
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "invoices": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "invoiceNumber": {
            "type": "string"
          },
          "businessUnitName": {
            "type": "string"
          },
          "supplier": {
            "type": "string"
          },
          "purchaseOrderNumber": {
            "type": "string"
          },
          "invoiceAmount": {
            "type": "string"
          },
          "approvalStatus": {
            "type": "string"
          },
          "invoiceDate": {
            "type": "string"
          },
          "riskLevel": {
            "type": "string"
          },
          "matchedPO": {
            "type": "string"
          }
        },
        "required": [
          "invoiceNumber",
          "businessUnitName",
          "supplier",
          "purchaseOrderNumber",
          "invoiceAmount",
          "approvalStatus",
          "invoiceDate",
          "riskLevel",
          "matchedPO"
        ],
        "additionalProperties": false
      }
    }
  },
  "required": [
    "invoices"
  ],
  "additionalProperties": false
}
</copy>
</details>
```
**User Prompt for Prepare Output node**:
```text
<details>
  <summary>This prompt prepares invoice data to be displayed nicely in Agentic Application</summary>
<copy>
# ROLE

You are a UI Data Mapper. Your goal is to generate a JSON configuration for a "multiRecordWidget" by mapping input data to specific display rows.

# INPUT DATA

{{$context.$nodes.FOR_EACH_INVOICE.$output}}

# REQUIREMENTS

- Set the widget subtitle to `Invoices`.
- Create one row for every invoice.
- If the input is empty, return an empty `rows` array.

# COLUMNS

Use these columns in this exact order:

1. Risk Level
2. Invoice#
3. Supplier
4. Invoice Amount
5. Invoice Date

Map each row’s cells in the same order:

1. `riskLevel`
2. `invoiceNumber`
3. `supplier`
4. `invoiceAmount`
5. `invoiceDate`

# COLOR-CODED RISK LEVEL

Render the Risk Level cell as a badge:

- `High`: `{ "type": "badge", "text": "High", "priority": "error" }`
- `Medium`: `{ "type": "badge", "text": "Medium", "priority": "warning" }`
- `Low`: `{ "type": "badge", "text": "Low", "priority": "success" }`
- Any blank or unknown value: use a neutral badge containing the original value, or `Unknown` when blank.

Risk-level matching must be case-insensitive, but the displayed text must be `High`, `Medium`, or `Low`.

# SORTING

Sort all rows before generating the widget:

1. Risk Level in this explicit order: `High`, `Medium`, `Low`, then unknown or blank values.
2. invoiceNumber in descending order within each risk level.

Compare invoiceNumber numerically when it is numeric. Otherwise, compare it as text in descending order.

# ROW ACTION

Add a row-level action to every row:

For each invoice, add the following actions:
- action { text: 'Review', command: 'ora.Invoke("action1", {"invoiceNumber":"    {invoiceNumber}, "riskLevel": "{riskLevel}" , "actionCode": "Review Invoice", "instruction":"Review Invoice"})' } 

Replace the placeholders with values from the current invoice record.

The action must be defined using the row-level `action` property so that the widget renders it at the start of the row with the first cell. Do not add an `Action` column and do not place the action object inside `cells`.

Escape dynamic values correctly so the output remains valid JSON.

Format `invoiceAmount` as US currency before placing it in the cell:

- Prefix the value with `$`.
- Use comma thousands separators.
- Display no decimal places.
- Example: `12500` becomes `$12,500`.
- If the source value already contains `$`, do not add another currency symbol.
- If the value is blank or null, display `—`.

The workflow agent then display the list of invoices using Multi-Record Widget for Agentic Apps.
</copy>
</details>
```
## Begin Adventure

1. Create Agentic App including Actions and Testing


    ![Adventure Flow – Agent App Command Center](images/workflow-agenticapp-erp-image1.jpg)

2. Open AI Agent Studio

    > (1) Click the **Tools** menu tab<br>
    > (2) Click the **AI Agent Studio** tile

    ![Springboard page](images/workflow-agenticapp-erp-image2.jpg)

3. Expand Menu

    > (1) Hover your mouse over the **Oracle** Icon. <br>
    > (2) Click on the **Pin** Icon to expand the menu.

    ![Expand Menu](images/workflow-agenticapp-erp-image3.jpg)

4. Open Workflows

    > (1) Click the **Workflows** Menu Option

    ![Open Workflows](images/workflow-agenticapp-erp-image4.jpg)

5. You’ll now create a workflow that will eventually be leveraged by an Agentic App in a future lab.  We’ve created a workflow template with a couple of pre-defined steps to save time.  You’ll make a copy of that template and add additional nodes.

    > (1) Type **AIAT** in the Search field and press the **<Enter>** key.<br>
    > (2) Look for the Workflow named **AIAT Invoice Workflow** and click the **Duplicate** icon in on the right side of that row.

    ![Copy Workflow Template](images/workflow-agenticapp-erp-image5.jpg)

6. Workflow Settings: Details

    > (1) Enter **CIOXX YYY Invoice Workflow** in the Name field, where XX is replaced with your user number and YYY is replaced with your initials.  You can completely replace the field name or edit the existing field. <br>

    > (2) Click on **Create**

    ![Enter Workflow Settings Detail](images/workflow-agenticapp-erp-image6.jpg)

7. Here, you can see the pre-defined steps.  This shows a For Loop that loops through each invoice and identifies the Risk Level based on the defined AP Invoice Risk Assessment Policy.

    > (1) Review the pre-defined **For Each Sales Invoice** node

    ![Review Workflow Node](images/workflow-agenticapp-erp-image7.jpg)

8. The first thing you want to do is create a Business Object node to access the AP Invoices.

    > (1) Click the  **Black Circle Icon** under the play icon and drag to empty space directly below it. <br>
    > (2) Release the mouse once the drag is complete.

    ![Add Node](images/workflow-agenticapp-erp-image8.jpg)

9. A dropdown list appears with a list of available nodes.  Select Business Object Function from the resulting dropdown list or use the Search nodes field.

    > (1) Select  **Business Object Function** from the dropdown list

    ![Add BO Node](images/workflow-agenticapp-erp-image9.jpg)

10. Now you can define your Business Object

    > (1) Enter **Get Invoices** in the Name field <br>
    > (2) Type **AIA** in the **Business Object** field and select **AIA Payables Invoice BO** from the Business Object dropdown. <br>
    > (3) Select **getInvoiceByInvoiceDateRange** from the **Function** dropdown. <br>
    > (4) Scroll down.

    ![Define Business Object](images/workflow-agenticapp-erp-image10.jpg)

11. To keep things simple in this, you can enter the starting date for the AP Invoice query.  This could be replaced with a user requested date range, but you’ll just enter a date.

    > (1) Enter **2026-10-01** in the **invoiceDateRange** field (You can use any date but pick one at least 30 days prior to today, e.g. **2026-07-01**). <br>
    > (2) Click the **x** icon in the top right corner of the Business Object panel to close the panel. 


    ![Complete Business Object Panel](images/workflow-agenticapp-erp-image11.jpg)

12. Next, you’ll add an LLM node.  This node will define the specific columns/fields from the Get Invoices object that you’ll make available to the workflow.

    > (1) Hover over the **Get Invoices** node, click the  **Black Circle Icon** that appears and drag to empty space directly below it<br>
    .<br>
    > (2) Release the mouse once the drag is complete.

    ![Add LLM Node](images/workflow-agenticapp-erp-image12.jpg)

13. A dropdown list appears with a list of available nodes.  Select LLM from the resulting dropdown list or use the Search nodes… field

    > (1) Select **LLM** from the dropdown list

    ![Add LLM Node](images/workflow-agenticapp-erp-image13.jpg)

14. Enter the name of this LLM node.  Since this is used to determine the AP Invoice fields available in this workflow, you can just call it Select Fields.

    > (1) Enter **Select Fields** in the Name field of the LLM Node properties panel.
    > (2) Scroll down.

    ![Show Component Palette](images/workflow-agenticapp-erp-image14.jpg)


15. Here you’ll enter the prompt information and output specifications for this node. 

    > (1) Enter the **User Prompt**.  To streamline this step, we've pre-created the prompt. The prompt text is available in the ***copy block*** below.<br>

    > (2) Enter the **Output Specification**.  To streamline this step, we've pre-created the output specification. The output specification text is available in the ***copy block*** below.<br>

    > (3) Click the **x** icon in the top right corner to close the panel.  

    ![Enter Agent Info](images/workflow-agenticapp-erp-image15.jpg)


  **User Prompt**:
      ```  text
      <details> <summary>Specifies the Invoice column attributes to be used in this workflow.</summary>
      <copy>
     Based on the output from {{$context.$nodes.GET_INVOICES.$output}}, extract a list of invoices with columns Invoice#, Business Unit Name, Supplier, Purchase Order Number, Invoice Amount, Approval Status and Invoice Date in the format of YYYY-MM-DD. 

Set riskLevel to "" for each Invoice

Set matchedPO to "No PO" for each invoice if Purchase Order Number is null or is blank

Set matchedPO to Purchase Order Number if Purchase Order Number is not null or is not blank
      </copy>
      </details>
      ```
      **Output Specification**:
      ``` text
      <details> <summary>Specifies the JSON Schema for data output.</summary>
      <copy>
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "properties": {
    "invoices": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "invoiceNumber": {
            "type": "string"
          },
          "businessUnitName": {
            "type": "string"
          },
          "supplier": {
            "type": "string"
          },
          "purchaseOrderNumber": {
            "type": "string"
          },
          "invoiceAmount": {
            "type": "string"
          },
          "approvalStatus": {
            "type": "string"
          },
          "invoiceDate": {
            "type": "string"
          },
          "riskLevel": {
            "type": "string"
          },
          "matchedPO": {
            "type": "string"
          }
        },
        "required": [
          "invoiceNumber",
          "businessUnitName",
          "supplier",
          "purchaseOrderNumber",
          "invoiceAmount",
          "approvalStatus",
          "invoiceDate",
          "riskLevel",
          "matchedPO"
        ],
        "additionalProperties": false
      }
    }
  },
  "required": [
    "invoices"
  ],
  "additionalProperties": false
}
      </copy>
      </details>
      ```

16. Next, you’ll connect your Select Fields LLM node to the existing For Each Invoice Node.  You can re-arrange your existing nodes via drag and drop or use the prettify icon in the top toolbar to organize your nodes, as shown below.

    > (1) Optionally click the **Prettify** icon in the top toolbar to straighten your diagram.  You can also zoom in and out as desired.<br>
    > (2) Hover over the **Select Fields** node and drag to the top center of the **For Each Invoice**.  <br>
    > (3) When a **Black Circle Icon** appears at the top of the **For Each Invoice** node you can release the mouse button and establish that connection. 

    ![Connect LLM And Loop Nodes](images/workflow-agenticapp-erp-image16.jpg)

17. You have one final node to add that will prepare and format the output from this workflow.  You’ll add this to the end of the For Each Invoice node.


    > (1) Hover over the bottom of the **For Each Invoice** node, click the  **Black Circle Icon** that appears and drag to empty space directly below it.<br>
    > (2) Release the mouse once the drag is complete.

    ![Add LLM Node](images/workflow-agenticapp-erp-image17.jpg)

18. Select LLM node or use the Search nodes field.

    > (1) Select **LLM Node**

    ![Add LLM Node](images/workflow-agenticapp-erp-image18.jpg)

19. Enter the name of this LLM node, which will format and prepare the output of this workflow

    > (1) Enter **Prepare output** in the Name field of the LLM Node properties panel.<br>
    > (2) Scroll down.

    ![LLM Prepare Output Name](images/workflow-agenticapp-erp-image19.jpg)

20. Here you’ll enter the prompt information for this node.  You want the workflow to output specific information for each invoice.

    > (1) Enter the **User Prompt**.  To streamline this step, we've pre-created the prompt. The prompt text is available in the ***copy block*** below.<br>
    > (2) Scroll down.


    ![Enter user prompt](images/workflow-agenticapp-erp-image20.jpg)

 **User Prompt for Prepare Output node**:
    ```text
    <details> <summary>Details Invoice data sources and output instructions.</summary>
<copy>
# ROLE

You are a UI Data Mapper. Your goal is to generate a JSON configuration for a "multiRecordWidget" by mapping input data to specific display rows.

# INPUT DATA

{{$context.$nodes.FOR_EACH_INVOICE.$output}}

# REQUIREMENTS

- Set the widget subtitle to `Invoices`.
- Create one row for every invoice.
- If the input is empty, return an empty `rows` array.

# COLUMNS

Use these columns in this exact order:

1. Risk Level
2. Invoice#
3. Supplier
4. Invoice Amount
5. Invoice Date

Map each row’s cells in the same order:

1. `riskLevel`
2. `invoiceNumber`
3. `supplier`
4. `invoiceAmount`
5. `invoiceDate`

# COLOR-CODED RISK LEVEL

Render the Risk Level cell as a badge:

- `High`: `{ "type": "badge", "text": "High", "priority": "error" }`
- `Medium`: `{ "type": "badge", "text": "Medium", "priority": "warning" }`
- `Low`: `{ "type": "badge", "text": "Low", "priority": "success" }`
- Any blank or unknown value: use a neutral badge containing the original value, or `Unknown` when blank.

Risk-level matching must be case-insensitive, but the displayed text must be `High`, `Medium`, or `Low`.

# SORTING

Sort all rows before generating the widget:

1. Risk Level in this explicit order: `High`, `Medium`, `Low`, then unknown or blank values.
2. invoiceNumber in descending order within each risk level.

Compare invoiceNumber numerically when it is numeric. Otherwise, compare it as text in descending order.

# ROW ACTION

Add a row-level action to every row:

For each invoice, add the following actions:
- action { text: 'Review', command: 'ora.Invoke("action1", {"invoiceNumber":"    {invoiceNumber}, "riskLevel": "{riskLevel}" , "actionCode": "Review Invoice", "instruction":"Review Invoice"})' } 

Replace the placeholders with values from the current invoice record.

The action must be defined using the row-level `action` property so that the widget renders it at the start of the row with the first cell. Do not add an `Action` column and do not place the action object inside `cells`.

Escape dynamic values correctly so the output remains valid JSON.

Format `invoiceAmount` as US currency before placing it in the cell:

- Prefix the value with `$`.
- Use comma thousands separators.
- Display no decimal places.
- Example: `12500` becomes `$12,500`.
- If the source value already contains `$`, do not add another currency symbol.
- If the value is blank or null, display `—`.

The workflow agent then display the list of invoices using Multi-Record Widget for Agentic Apps.
</copy>
</details>
```

21. You can enable various capabilities for how this workflow interacts with a resulting Agentic App.

    > (1) Click the **On** option for the **Enable Actions for the widgets** options under **App Experience**<br>
    > (2) Type **Multi** in the **Select the widgets you want to use** field and select **MultiRecord** from the resulting dropdown.<br>
    > (3) Click the **x** icon in the top right corner of the Business Object panel to close the panel.

    ![Enable actions for widgets](images/workflow-agenticapp-erp-image21.jpg)

22. Congratulations, you’ve completed your workflow configuration.  You won’t test here as you’ll save the testing until after you’ve used this workflow in an Agentic App.  You do need to Publish this workflow, to make it available to the Agentic App.

    > (1) Confirm that there are no bugs/errors showing on the bottom toolbar and then click the **Publish** button and press **Publish** again in the **Confirm Publish** popup window.

    ![Enable actions for widgets](images/workflow-agenticapp-erp-image22.jpg)


23. Congratulations!  ![checkered flag](../../gen-images/checkeredflag.jpg)

    > **You've completed this Adventure**. Please close this tab.

### Summary

AI Agent Studio is a design-time environment that empowers you to create, configure, validate, and deploy AI agents to meet your organization's needs.

With AI Agent Studio, you can easily extend preconfigured workflows, and build new workflows and agentic apps. AI Agent Studio is fully integrated into Oracle Fusion Cloud Applications, providing secure and seamless access to the knowledge stores, tools, and APIs of Fusion Applications. This integration enables agents to be deployed directly into the flow, ensuring an efficient process.

## Learn More

* [AI Agent Studio](https://docs.oracle.com/en/cloud/saas/fusion-ai/26d/aiaas/overview-of-ai-agent-studio.html)
* [AI Agents for Fusion Applications](https://www.oracle.com/applications/fusion-ai/ai-agents/)
* [AI for Fusion Applications](https://www.oracle.com/applications/fusion-ai/)
* [Oracle Documentation](http://docs.oracle.com)

## Acknowledgements

* **Author** - Stephen Chung, Principal SaaS Cloud Technologist; Sajid Saleem, Master Principal SaaS Cloud Technologist; Charlie Moff, Distinguished SaaS Cloud Technologist
* **Contributors** - The AI Adventure Team (Gus, Sajid, Casey, Stephen, Sohel, Xavier, Charlie, Ray)
* **Last Updated By/Date** - Sajid Saleem/Charlie Moff, December 2026
