# Hello World, Game and Mobile App

## Introduction

In this lab, you will use Codex CLI in OCI Cloud Shell to generate and publish a Hello World page. You can then build *Orbital Defense*, an original arcade game, and a mobile restaurant ordering app.

Estimated time: 30 min

### Objectives

- Install and authenticate Codex CLI in Cloud Shell.
- Generate a Hello World page and publish it from a private OCI Object Storage bucket.
- Plan, build, and publish an arcade game and a mobile application.

### Prerequisites

To run Codex in Cloud Shell, complete the previous lab. Have your publishing compartment OCID and the OpenAI API key you obtained through either route in Lab 1 ready. If your instructor uses another provider, use the key they designate. You can open the browser examples in Tasks 2, 3, and 5 without an API key or Cloud Shell.

## Task 1: Install Codex CLI in Cloud Shell

1. In the OCI Console, select your lab region. Open **Developer Tools** and choose **Cloud Shell**. In the Cloud Shell **Network** menu, select **Public Network** so Cloud Shell can reach the Codex installer and your API endpoint. Cloud Shell comes with a pre-authenticated OCI CLI. Use the same Cloud Shell region throughout the Object Storage exercises. [Cloud Shell networking](https://docs.oracle.com/en-us/iaas/Content/API/Concepts/cloudshellintro_topic-Cloud_Shell_Networking.htm)

2. Install Codex CLI. If prompted to start Codex now, press **Enter** to accept **No**.

    ````
    <copy>
    cd $HOME
    curl -fsSL https://chatgpt.com/codex/install.sh | sh
    export PATH="$HOME/.local/bin:$PATH"
    codex --version
    </copy>
    ````

3. Download the [lab ZIP](files/oci-vibe-codex-lab.zip) and upload it to your Cloud Shell home directory using **Menu** > **Upload**. Unzip it from your home directory. The ZIP creates the `oci-vibe-codex` folder. If that folder already contains an earlier run you want to keep, rename it in Cloud Shell before unzipping.

    ````
    <copy>
    cd ~
    unzip oci-vibe-codex-lab.zip
    cd ~/oci-vibe-codex
    git init
    </copy>
    ````

4. Configure Codex from the lab folder.

    ````
    <copy>
    ./setup_codex.sh
    </copy>
    ````

    Fill in the prompts using the values for your provider.

    | Prompt | OpenAI | OCI Generative AI | Compatible gateway |
    | --- | --- | --- | --- |
    | API base URL | Press **Enter** for `https://api.openai.com/v1`. | Enter the regional base URL, such as `https://inference.generativeai.eu-frankfurt-1.oci.oraclecloud.com/openai/v1`. | Enter the HTTPS base URL from your instructor. |
    | Model ID | Press **Enter** for the default, or enter the model ID from your instructor. | Enter the model ID from your instructor, such as `openai.gpt-6-astra`. | Enter the model ID from your instructor. |
    | OCI Generative AI project OCID | No prompt | Enter the required OCI Generative AI project OCID from your instructor. | No prompt |
    | API key | Enter your OpenAI API key. | Enter your OCI Generative AI API key. | Enter the API key for that gateway. |

    The Project OCID is required only for the OCI Responses API setup shown here. It identifies the OCI Generative AI project. The compartment OCID used to publish the exercises is a separate value. [OCI Responses API](https://docs.oracle.com/en-us/iaas/Content/generative-ai/responses-api.htm)

    The key stays hidden when you paste it. Codex stores the credential in your Cloud Shell home directory under `~/.codex-oci-lab`. The lab files and browser examples require no embedded key. Confirm that Codex shows **API key configured**. Run `./setup_codex.sh` again from the lab folder if you need to change the URL, model, or key.

    ![Codex login status in Cloud Shell](images/codex-api-key-configured.jpg)

## Task 2: Hello World

1. Open the `hello` directory and start Codex with the settings from Task 1.

    ````
    <copy>
    cd ~/oci-vibe-codex/hello
    ../start_codex.sh
    </copy>
    ````

2. If Codex asks whether to trust the folder, check that it is the lab folder and select **Trust and continue**.

3. Enter this prompt in Codex.

    > Create an `index.html` in the current directory. Make a responsive page with the heading “Hello from OCI Cloud Shell!” and a button labeled “Change greeting” that changes the greeting when clicked. Keep everything in one file using HTML, CSS, and JavaScript.

    ![Interactive Codex CLI in Cloud Shell showing the Hello World prompt and Codex response](images/codex-cli-hello.jpg)

4. Review the file Codex creates, then exit Codex. Publish the page from the lab directory.

    ````
    <copy>
    cd ~/oci-vibe-codex
    ./bucket_publish_private.sh hello
    </copy>
    ````

    When prompted, enter the compartment OCID from Lab 1. The script creates a private bucket, saves its name for later exercises, and prints a read-only link that expires after one hour.

5. Open the printed link, check the heading, and click **Change greeting**. Keep the link out of screenshots and shared notes.

    ![Published Hello World page after clicking Change greeting](images/codex-hello-world.jpg)

    [Open the Hello World example in your browser](files/examples/hello/index.html) if you are following along without Cloud Shell.

## Task 3: Orbital Defense

1. In Cloud Shell, open the game directory and start Codex.

    ````
    <copy>
    cd ~/oci-vibe-codex/space-invaders
    ../start_codex.sh
    </copy>
    ````

2. Enter this prompt in Codex.

    > Build an original browser arcade shooter called Orbital Defense. The player moves a ship left and right along the bottom of the screen and fires at waves of aliens. Enemies advance in formations, descend toward the player, and fire back. Give the player destructible shields, three lives, a score, and a restart button. Make later waves faster. Use the arrow keys and Space on a keyboard, and add onscreen move and fire buttons for touch. Create original ships, enemies, visuals, and wave layouts. Put the game in `site/index.html`, `site/assets/styles.css`, and `site/assets/app.js`. Load both assets using paths relative to the HTML page.

3. Review the files and exit Codex. Return to the lab directory and publish the game using the private bucket from Task 2.

    ````
    <copy>
    cd ~/oci-vibe-codex
    ./bucket_publish_private.sh space-invaders
    </copy>
    ````

    The script uploads the game to a new prefix in the private bucket and creates a one-hour, read-only link. The same link serves the page and its relative assets. Bucket listing is disabled. See Task 6 for the full publishing code. [Object Storage pre-authenticated requests for a prefix](https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingpreauthenticatedrequests_topic-To_create_a_preauthenticated_request_for_all_objects_in_a_bucket.htm)

4. Open the printed link. Start the game and try the keyboard and onscreen controls. Shoot an alien to check that the score increases. Take a hit to verify that you lose a life, then restart and confirm that the score and lives reset.

    ![Orbital Defense showing the alien formation and shields during play](images/codex-orbital-defense.jpg)

    [Play the Orbital Defense example in your browser](files/examples/space-invaders/index.html). Use the onscreen arrow and fire buttons on a phone.

## Task 4: Orbital Defense: plan + build

1. Return to the game directory in Cloud Shell and start Codex.

    ````
    <copy>
    cd ~/oci-vibe-codex/space-invaders
    ../start_codex.sh
    </copy>
    ````

2. Ask Codex to plan an improvement before editing.

    > Review Orbital Defense and propose a plan to add or refine pause and resume controls for both keyboard and touch players. Keep the current score and ship position when the player resumes. Wait for my approval before editing files.

3. Review the plan and answer any questions. When ready, ask Codex to implement it and review the changes.

4. Exit Codex and publish the updated game.

    ````
    <copy>
    cd ~/oci-vibe-codex
    ./bucket_publish_private.sh space-invaders
    </copy>
    ````

5. Open the new link, score a hit, then pause and resume. Verify that the score and ship position are preserved.

## Task 5: Mobile App: plan + build

1. In Cloud Shell, open the mobile app directory and start Codex.

    ````
    <copy>
    cd ~/oci-vibe-codex/mobile
    ../start_codex.sh
    </copy>
    ````

2. Enter this prompt in Codex.

    > Plan a mobile-first restaurant ordering app in `site/index.html`, `site/assets/styles.css`, and `site/assets/app.js`. Show a restaurant menu with categories, item names, and prices. Let diners add items to an order, change quantities, remove items, and see the updated total. Add a review step and a confirmation screen for a simulated order. Keep everything in the browser and use paths relative to `index.html` for the assets. Wait for my approval before creating files.

3. Review the plan and answer any questions. When ready, ask Codex to build it and review the generated files.

4. Exit Codex and publish the app.

    ````
    <copy>
    cd ~/oci-vibe-codex
    ./bucket_publish_private.sh mobile
    </copy>
    ````

5. Open the printed link. Add two menu items, change a quantity, and remove an item. Check that the total updates, then review the order and confirm that the app shows a confirmation.

    ![Mobile restaurant ordering app showing the menu and order total](images/codex-restaurant.jpg)

    [Open the restaurant ordering example in your browser](files/examples/mobile/index.html). The example simulates an order and does not send it to a restaurant.

## Task 6: Skills

The arcade game and mobile app each include a `deploy` skill. A skill is a folder containing a `SKILL.md` file with a name, description, and instructions that Codex can follow. [Codex skills](https://learn.chatgpt.com/docs/build-skills)

1. In Cloud Shell, open the game directory and read the skill.

    ````
    <copy>
    cd ~/oci-vibe-codex/space-invaders
    cat .agents/skills/deploy/SKILL.md
    </copy>
    ````

2. Start Codex from the game directory.

    ````
    <copy>
    ../start_codex.sh
    </copy>
    ````

    Type **`$deploy`** in Codex. It uses the private bucket saved in Task 2. Cloud Shell's OCI CLI may need to run outside the Codex sandbox. If Codex asks for permission, check that the command runs the supplied publisher for your exercise and bucket, then approve it. If you cannot approve the command, exit Codex and run the publisher directly as in Task 3 or Task 5.

3. The skill runs the same publishing script from Tasks 3–5. It saves the new link in a private temporary file and tells you which file to read. Exit Codex, display that file in Cloud Shell, and open the link in your browser. Keep the link out of the conversation and shared notes.

    ![Cloud Shell verification of private publishing for all three exercises](images/codex-publishing-verification.jpg)

### Private publishing code

The commands in Tasks 2–5 run this script. You can read the code here or open `bucket_publish_private.sh` in the lab folder.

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
: "${region:?Run this script in OCI Cloud Shell}"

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
expires=$(date -u -d '+1 hour' '+%Y-%m-%dT%H:%M:%SZ')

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

Optionally, run `./setup_codex.sh` again from the lab folder and enter another model ID supported by your endpoint. Repeat one exercise and compare the results.

## END

Congratulations! You have finished the lab.

Exit Codex and sign out of the lab configuration.

````
<copy>
cd ~/oci-vibe-codex
./start_codex.sh logout
</copy>
````

## Acknowledgements

- **Author**
    - Marc Gueury, AI Agents Black Belt
    - Ilayda Temir, Generative AI Black Belt
