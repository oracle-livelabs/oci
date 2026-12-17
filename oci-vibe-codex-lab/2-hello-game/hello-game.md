# Build and Publish with Codex in OCI Cloud Shell

## Introduction

Use Codex CLI in OCI Cloud Shell to build a Hello World page, the *Orbital Defense* arcade game, and a mobile restaurant ordering app. Publish each exercise to a private OCI Object Storage bucket and verify it in your browser.

Estimated time: 30 min

### Objectives

- Configure Codex CLI in OCI Cloud Shell.
- Build and test a web page, an arcade game, and a mobile application.
- Use `$deploy` to publish the exercises to a private OCI Object Storage bucket and open their time-limited, read-only links.

### Prerequisites

Complete Lab 1. Have Codex CLI available in OCI Cloud Shell, along with your provider’s API key and the OCI compartment OCID for publishing.

## Task 1: Configure Codex for the Lab

1. Open Cloud Shell in the OCI Console and confirm **Public Network** is selected. Use the same region throughout the Object Storage exercises.
2. Download the [lab ZIP](files/oci-vibe-codex-lab.zip) and upload it to your Cloud Shell home directory using **Menu** > **Upload**. The ZIP creates the `oci-vibe-codex` folder. If that folder already exists, rename it in Cloud Shell before unzipping.

    ````
    <copy>
    cd ~
    unzip oci-vibe-codex-lab.zip
    cd ~/oci-vibe-codex
    </copy>
    ````

3. Configure Codex from the lab folder.

    ````
    <copy>
    ./setup_codex.sh
    </copy>
    ````

    Fill in the prompts using the values for your provider.

    | Prompt | OpenAI | OCI Generative AI | Compatible gateway |
    | --- | --- | --- | --- |
    | API base URL | Press **Enter** for `https://api.openai.com/v1`. | Enter the base URL for the **project's region**, such as `https://inference.generativeai.eu-frankfurt-1.oci.oraclecloud.com/openai/v1`. | Enter the HTTPS base URL from your instructor. |
    | Model ID | Press **Enter** for the default, or enter the model ID from your instructor. | Enter the model ID from your instructor, such as `openai.gpt-6-astra`. | Enter the model ID from your instructor. |
    | OCI Generative AI project OCID | No prompt | Enter the required OCI Generative AI project OCID from your instructor. | No prompt |
    | API key | Enter your OpenAI API key. | Enter your OCI Generative AI API key. | Enter the API key for that gateway. |

    The Project OCID is required only for the OCI Responses API setup shown here. It identifies the OCI Generative AI project. The compartment OCID used to publish the exercises is a separate value. [OCI Responses API](https://docs.oracle.com/en-us/iaas/Content/generative-ai/responses-api.htm)

    For OCI Generative AI, compare the region in the project OCID with the region in the API base URL. A project OCID beginning with `ocid1.generativeaiproject.oc1.eu-frankfurt-1.` requires the Frankfurt endpoint, even if your Cloud Shell session is in another region. The setup script stops before asking for your API key if the regions differ. Rerun `./setup_codex.sh` with the base URL shown in the error message, and use the model and API key provided for that region. [OCI project setup](https://docs.oracle.com/en-us/iaas/Content/generative-ai/use-project.htm)

    The key stays hidden when you paste it. Codex stores the credential in your Cloud Shell home directory under `~/.codex-oci-lab`. The lab files and browser examples require no embedded key. Confirm that Codex shows **API key configured**. Run `./setup_codex.sh` again from the lab folder if you need to change the URL, model, or key.

    ![Codex login status in Cloud Shell](images/codex-api-key-configured.jpg)

## Task 2: Hello World

1. In Cloud Shell, open the `hello` directory and start Codex with the settings from Task 1.

    ````
    <copy>
    cd ~/oci-vibe-codex/hello
    ../start_codex.sh --sandbox workspace-write --ask-for-approval on-request
    </copy>
    ````

2. If Codex asks whether to trust the folder, check that it is the lab folder and select **Trust and continue**.

3. Enter this prompt in Codex.

    > Create an `index.html` in the current directory. Make a responsive page with the heading “Hello from OCI Cloud Shell!” and a button labeled “Change greeting” that changes the greeting when clicked. Keep everything in one file using HTML, CSS, and JavaScript.

    ![Interactive Codex CLI in Cloud Shell showing the Hello World prompt and Codex response](images/codex-cli-hello.jpg)

4. Review `hello/index.html`. Type **`$deploy`** in Codex to publish. On the first publish, give Codex the compartment OCID from Lab 1. The skill creates and saves a private bucket for the other exercises. See Task 6 for how to approve the publisher and open the one-hour, read-only link.

5. Open the published link, check the heading, and click **Change greeting**. Keep private links out of screenshots and shared notes.

    ![Published Hello World page after clicking Change greeting](images/codex-hello-world.jpg)

    [Open the finished Hello World example](files/examples/hello/index.html).

## Task 3: Orbital Defense

1. In Cloud Shell, open the `space-invaders` directory and start Codex.

    ````
    <copy>
    cd ~/oci-vibe-codex/space-invaders
    ../start_codex.sh --sandbox workspace-write --ask-for-approval on-request
    </copy>
    ````

2. Enter this prompt in Codex.

    > Build an original browser arcade shooter called Orbital Defense. The player moves a ship left and right along the bottom of the screen and fires at waves of aliens. Enemies advance in formations, descend toward the player, and fire back. Give the player destructible shields, three lives, a score, and a restart button. Make later waves faster. Use the arrow keys and Space on a keyboard, and add onscreen move and fire buttons for touch. Create original ships, enemies, visuals, and wave layouts. Put the game in `site/index.html`, `site/assets/styles.css`, and `site/assets/app.js`. Load both assets using paths relative to the HTML page.

3. Review the generated files. Type **`$deploy`** in Codex to publish the game under a new prefix in the private bucket from Task 2. The one-hour, read-only link serves the page and its relative assets. Bucket listing is disabled. [Object Storage pre-authenticated requests for a prefix](https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingpreauthenticatedrequests_topic-To_create_a_preauthenticated_request_for_all_objects_in_a_bucket.htm)

4. Open the published link. Start the game and try the keyboard and onscreen controls. Shoot an alien to check that the score increases. Take a hit to verify that you lose a life, then restart and confirm that the score and lives reset.

    ![Orbital Defense showing the alien formation and shields during play](images/codex-orbital-defense.jpg)

    [Play the Orbital Defense example in your browser](files/examples/space-invaders/index.html). Use the onscreen arrow and fire buttons on a phone.

## Task 4: Orbital Defense: plan + build

1. In Cloud Shell, return to the game directory and start Codex.

    ````
    <copy>
    cd ~/oci-vibe-codex/space-invaders
    ../start_codex.sh --sandbox workspace-write --ask-for-approval on-request
    </copy>
    ````

2. Ask Codex to plan an improvement before editing.

    > Review Orbital Defense and propose a plan to add or refine pause and resume controls for both keyboard and touch players. Keep the current score and ship position when the player resumes. Wait for my approval before editing files.

3. Review the plan and answer any questions. When ready, ask Codex to implement it and review the changes.

4. Type **`$deploy`** in Codex to publish the updated game.

5. Open the new link, score a hit, then pause and resume. Verify that the score and ship position are preserved.

## Task 5: Mobile App: plan + build

1. In Cloud Shell, open the `mobile` directory and start Codex.

    ````
    <copy>
    cd ~/oci-vibe-codex/mobile
    ../start_codex.sh --sandbox workspace-write --ask-for-approval on-request
    </copy>
    ````

2. Enter this prompt in Codex.

    > Plan a mobile-first restaurant ordering app in `site/index.html`, `site/assets/styles.css`, and `site/assets/app.js`. Show a restaurant menu with categories, item names, and prices. Let diners add items to an order, change quantities, remove items, and see the updated total. Add a review step and a confirmation screen for a simulated order. Keep the confirmation screen hidden and out of the way on initial load and throughout menu browsing, cart editing, and order review. Make sure CSS preserves its hidden state. Show it only after the diner submits the simulated order. Hide it again and clear the cart when the diner starts a new order. Keep everything in the browser and use paths relative to `index.html` for the assets. Wait for my approval before creating files.

3. Review the plan and answer any questions. When ready, ask Codex to build it and review the generated files.

4. Review the generated files and type **`$deploy`** in Codex. The skill reuses the private bucket from Task 2.

5. Open the published link and narrow the browser window to check the mobile layout. Verify that the menu is usable and the confirmation screen is hidden. Add two items, change a quantity, and remove an item. Verify that the total updates and that the confirmation screen stays hidden during review. Submit the simulated order and check that the confirmation appears. Start a new order and verify that the confirmation disappears and the cart is empty.

    ![Mobile restaurant ordering app showing the menu and order total](images/codex-restaurant.jpg)

    [Open the restaurant ordering example in your browser](files/examples/mobile/index.html). The example simulates an order and does not send it to a restaurant.

## Task 6: Using the Publish Skill

Each exercise includes a `$deploy` skill in `.agents/skills/deploy/SKILL.md`. Open the exercise itself as your Codex project so Codex can find the skill. In Cloud Shell, start Codex from the exercise folder using the command in Tasks 2–5. [Codex skills](https://learn.chatgpt.com/docs/build-skills)

1. Type **`$deploy`** in the exercise's Codex session. Publish Hello World first so the skill can create and save the private bucket. After that, use `$deploy` in each exercise session to publish to the same bucket.
2. If Codex asks for permission, check that it is running the supplied publisher for your exercise and approve it. The OCI CLI may need to run outside the Codex sandbox.
3. Codex reports the path to a private temporary file containing the link. From the same shell environment, use `cat` with the reported path and open the URL in your browser. In Cloud Shell, exit Codex to return to the shell prompt. Keep the link out of the conversation and shared notes.

    ![Cloud Shell verification of private publishing for all three exercises](images/codex-publishing-verification.jpg)

### Terminal fallback

If Codex cannot access your OCI CLI configuration or you cannot approve the publisher in Codex, run the matching command from the extracted lab folder in your configured Bash terminal. Use the same Object Storage region for all three exercises.

```bash
./bucket_publish_private.sh hello
./bucket_publish_private.sh space-invaders
./bucket_publish_private.sh mobile
```

### Private publishing code

The `$deploy` skill calls this script. You can read the code here or open `bucket_publish_private.sh` in the lab folder.

```bash
#!/usr/bin/env bash
# Publish a lab exercise through a one-hour, read-only Object Storage link.
set -euo pipefail

if [[ $# -lt 1 || $# -gt 2 || ( "$1" != hello && "$1" != mobile && "$1" != space-invaders ) ]]; then
  echo "Usage: $0 {hello|mobile|space-invaders} [private-bucket-name]" >&2
  exit 1
fi

exercise=$1
bucket=${2:-}
script_dir=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)
bucket_file="$script_dir/.private-bucket"
region=${OCI_CLI_REGION:-${OCI_REGION:-${OCI_CLI_PROFILE:-}}}
: "${region:?Set OCI_CLI_REGION to your Object Storage region or run this script in Cloud Shell}"

site="$script_dir/$exercise/site"
if [[ "$exercise" == hello ]]; then
  site="$script_dir/hello"
fi

if [[ ! -s "$site/index.html" ]]; then
  echo "Generate the $exercise index.html file before publishing." >&2
  exit 1
fi

if [[ -z "$bucket" && -s "$bucket_file" ]]; then
  bucket=$(<"$bucket_file")
fi

deployment="$(date -u +%Y%m%d%H%M%S)-$RANDOM"
if [[ -z "$bucket" ]]; then
  if [[ "$exercise" != hello ]]; then
    echo "Publish Hello World first or pass the name of an existing private bucket." >&2
    exit 1
  fi

  IFS= read -r -p 'OCI compartment OCID: ' compartment
  : "${compartment:?Enter the compartment OCID from Lab 1}"
  bucket="oci-vibe-codex-hello-$deployment"
  oci os bucket create --region "$region" --compartment-id "$compartment" \
    --name "$bucket" --public-access-type NoPublicAccess >/dev/null

  # Save the bucket as soon as creation succeeds so a retry can reuse it.
  temp_bucket_file=$(mktemp "$bucket_file.XXXXXX")
  trap 'rm -f -- "$temp_bucket_file"' EXIT
  printf '%s\n' "$bucket" >"$temp_bucket_file"
  mv -f -- "$temp_bucket_file" "$bucket_file"
fi

bucket_access=$(oci os bucket get --region "$region" --bucket-name "$bucket" \
  --query 'data."public-access-type"' --raw-output)
if [[ "$bucket_access" != NoPublicAccess ]]; then
  echo "Choose a private Object Storage bucket." >&2
  exit 1
fi

prefix="$exercise/$deployment/"
object_name="${prefix}index.html"
if ! expires=$(date -u -d '+1 hour' '+%Y-%m-%dT%H:%M:%SZ' 2>/dev/null); then
  expires=$(date -u -v+1H '+%Y-%m-%dT%H:%M:%SZ')
fi

if [[ "$exercise" == hello ]]; then
  oci os object put --region "$region" --bucket-name "$bucket" \
    --name "$object_name" --file "$site/index.html" \
    --content-type 'text/html; charset=utf-8' --content-disposition inline \
    --no-overwrite >/dev/null

  access_uri=$(oci os preauth-request create --region "$region" --bucket-name "$bucket" \
    --name "$exercise-$deployment" --access-type ObjectRead --object-name "$object_name" \
    --time-expires "$expires" --query 'data."access-uri"' --raw-output)
else
  upload_output=$(oci os object bulk-upload --region "$region" --bucket-name "$bucket" \
    --src-dir "$site" --prefix "$prefix" --no-overwrite --no-follow-symlinks \
    --exclude '.*' --exclude '*/.*' --content-type auto --verify-checksum \
    --query 'length("upload-failures")' --raw-output)
  upload_failures=${upload_output##*$'\n'}
  if [[ "$upload_failures" != 0 ]]; then
    echo "Could not verify the upload for $exercise. The access link was not created." >&2
    exit 1
  fi

  access_uri=$(oci os preauth-request create --region "$region" --bucket-name "$bucket" \
    --name "$exercise-$deployment" --access-type AnyObjectRead --object-name "$prefix" \
    --bucket-listing-action Deny --time-expires "$expires" \
    --query 'data."access-uri"' --raw-output)
  if [[ "$access_uri" != /p/*/o/ ]]; then
    echo "OCI did not return the expected access URI for $exercise." >&2
    exit 1
  fi
  access_uri+="$object_name"
fi

if [[ "$access_uri" != /p/*/o/"$object_name" ]]; then
  echo "OCI did not return the expected address for $object_name." >&2
  exit 1
fi

printf 'Private bucket: %s\nLink expires at %s\n' "$bucket" "$expires" >&2
printf 'https://objectstorage.%s.oraclecloud.com%s\n' "$region" "$access_uri"
```

## Task 7: More models

In Cloud Shell, you can run `./setup_codex.sh` again from the lab folder and enter another model ID supported by your endpoint. Repeat one exercise and compare the results.

## Finish the Lab

Exit Codex and sign out of the lab configuration.

````
<copy>
cd ~/oci-vibe-codex
./start_codex.sh logout
</copy>
````

**Please proceed to the [next lab](#next).**

## Acknowledgements

- **Author**
    - Marc Gueury, AI Agents Black Belt
