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

    ![Cloud Shell Upload](images/console-upload.png)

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

    | Prompt | OpenAI | Compatible gateway |
    | --- | --- | --- |
    | API base URL | Press **Enter** for `https://api.openai.com/v1`. | Enter the HTTPS base URL from your instructor. |
    | Model ID | Press **Enter** for the default, or enter the model ID from your instructor. | Enter the model ID from your instructor ex: `openai.gpt-6-astra`. |
    | API key | Enter your OpenAI API key. | Enter the API key for that gateway. |

    The key stays hidden when you paste it. Codex stores the credential in your Cloud Shell home directory under `~/.codex-oci-lab`. The lab files and browser examples require no embedded key. Confirm that Codex shows **API key configured**. Run `./setup_codex.sh` again from the lab folder if you need to change the URL, model, or key.

    ![Codex login status in Cloud Shell](images/codex-api-key-configured.jpg)

## Task 2: Hello World

1. In Cloud Shell, open the `hello` directory and start Codex. The launcher uses the model settings from Task 1 and asks for approval when publishing needs OCI network access.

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

4. Review `hello/index.html`. Type **`$deploy`** in Codex to publish. On the first publish, give Codex the compartment OCID from Lab 1. The skill creates and saves a private bucket for the other exercises. See Task 6 for how to approve the publisher and open the one-hour, read-only link.

5. Open the published link, check the heading, and click **Change greeting**. Keep private links out of screenshots and shared notes.

    ![Published Hello World page after clicking Change greeting](images/codex-hello-world.jpg)

    [Open the finished Hello World example](files/examples/hello/index.html).

## Task 3: Orbital Defense

1. In Cloud Shell, open the `space-invaders` directory and start Codex.

    ````
    <copy>
    cd ~/oci-vibe-codex/space-invaders
    ../start_codex.sh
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
    ../start_codex.sh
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
    ../start_codex.sh
    </copy>
    ````

2. Enter this prompt in Codex.

    > Plan a mobile-first restaurant ordering app in `site/index.html`, `site/assets/styles.css`, and `site/assets/app.js`. Show a restaurant menu with categories, item names, and prices. Let diners add items to an order, change quantities, remove items, and see the updated total. Add a review step and a confirmation screen for a simulated order. Keep the confirmation screen hidden and out of the way on initial load and throughout menu browsing, cart editing, and order review. Make sure CSS preserves its hidden state. Show it only after the diner submits the simulated order. Hide it again and clear the cart when the diner starts a new order. Keep everything in the browser and use paths relative to `index.html` for the assets. Wait for my approval before creating files.

3. Review the plan and answer any questions. When ready, ask Codex to build it and review the generated files.

4. Review the generated files and type **`$deploy`** in Codex. The skill reuses the private bucket from Task 2.

5. Open the published link and narrow the browser window to check the mobile layout. Verify that the menu is usable and the confirmation screen is hidden. Add two items, change a quantity, and remove an item. Verify that the total updates and that the confirmation screen stays hidden during review. Submit the simulated order and check that the confirmation appears. Start a new order and verify that the confirmation disappears and the cart is empty.

    ![Mobile restaurant ordering app showing the menu and order total](images/codex-restaurant.png)

    [Open the restaurant ordering example in your browser](files/examples/mobile/index.html). The example simulates an order and does not send it to a restaurant.

## Task 6: Understand the Deploy Skill

A Codex skill is a reusable set of instructions for a specific task. Its `SKILL.md` file starts with a name and a description that help Codex identify when to use it. The rest of the file tells Codex how to carry out the task. [Codex skills](https://learn.chatgpt.com/docs/build-skills)

Each exercise includes the same skill at `.agents/skills/deploy/SKILL.md`. Start Codex from the exercise folder and type `$deploy` to invoke it. The skill tells Codex when to ask for the compartment OCID, how to call the supplied publisher, and where to save the private link.

<pre><code>---
name: deploy
description: Publish the current Hello World, Orbital Defense, or mobile app exercise to private OCI Object Storage and create a time-limited, read-only link.
---

# Deploy the Current Exercise

1. Run from the current exercise directory (&#96;hello&#96;, &#96;space-invaders&#96;, or &#96;mobile&#96;). Use &#96;bucket_publish_private.sh&#96; from the parent lab directory. It uses the configured Object Storage region and reuses the bucket recorded in the lab's &#96;.private-bucket&#96; file.
2. For the first Hello World publish, if there is no saved bucket or explicitly supplied bucket, ask for the compartment OCID from Lab 1. Set &#96;compartment_ocid&#96; to that value as a quoted shell variable in the same command that runs the publisher. Later publishes use the saved bucket. If the learner specifies a different private bucket, append its quoted name as the second argument to the publisher.
3. Request approval for the publisher with OCI network access before running it. In Codex CLI, use &#96;sandbox_permissions: "require_escalated"&#96; for the publisher command below when the tool supports it. Ask only to run this command for the current exercise. The sandbox can block OCI network access with &#96;[Errno 1] Operation not permitted&#96;. If a sandboxed attempt hits that error before reaching OCI, request approval to retry the same command with network access. If approval is denied or unavailable, stop and point the learner to the lab’s Known issues section. Pass the compartment OCID on standard input and print the publisher’s URL only after it succeeds.

   &#96;&#96;&#96;bash
   set -euo pipefail
   lab_root=$(cd .. &amp;&amp; pwd)
   exercise=$(basename "$PWD")
   link=$(printf '%s\n' "${compartment_ocid:-}" |
     "$lab_root/bucket_publish_private.sh" "$exercise")
   printf '%s\n' "$link"
   &#96;&#96;&#96;

4. On success, show the bare URL on its own line in the final Codex response so the Cloud Shell terminal can detect it. Copy it exactly as printed. Do not wrap it in Markdown link syntax, brackets, angle brackets, or backticks, and do not put punctuation after it. Report the expiry on a separate line if the publisher provides it. On failure, report the publisher's error.</code></pre>

Codex asks for approval to run the publisher with OCI network access. Check that the command runs `bucket_publish_private.sh` for the current exercise, then approve it. Open the URL shown on its own line in Codex’s success message. The link gives anyone who has it read access to the exercise until it expires.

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

## Known issues

### Codex cannot find `$deploy`

In Cloud Shell, go to the exercise folder and check for the skill before starting a new Codex session. For Hello World, run:

```bash
cd ~/oci-vibe-codex/hello
ls -l .agents/skills/deploy/SKILL.md
../start_codex.sh
```

At the Codex prompt, type `$deploy` and select **deploy** from the skill picker. For the other exercises, use the `space-invaders` or `mobile` folder. If `SKILL.md` is missing, download the current Lab 2 ZIP from Task 1 and extract it into a fresh folder so you keep any work from your earlier copy.

### Codex cannot request OCI network approval

If `$deploy` says the session cannot approve OCI network access before running the publisher, exit Codex with `/exit`. Relaunch it from the exercise folder with the current lab launcher, which starts Codex in workspace-write mode with approvals on request. For Hello World, run this in Cloud Shell:

```bash
cd ~/oci-vibe-codex/hello
../start_codex.sh
```

Type `$deploy` in the new session. Check that the approval prompt runs `bucket_publish_private.sh` for your exercise, then approve it. If the new session still cannot request approval, use the Cloud Shell publisher commands below.

### Publish issue

If the publisher reports a read-only `/etc/extensions/climetrics/num_invocations` file, install the current Lab 2 ZIP. Its publisher gives OCI CLI a temporary writable metrics directory when the Cloud Shell counter is read-only. Restart Codex from the exercise folder and retry `$deploy`. If Codex asks to retry with OCI network access, verify that it is running the same publisher command for your exercise before approving it.

If Codex cannot access the OCI CLI or you cannot approve the publisher in Codex, exit Codex and return to `~/oci-vibe-codex`. In Cloud Shell, run the command for your exercise. Use the same Object Storage region for all three exercises.

```bash
./bucket_publish_private.sh hello
./bucket_publish_private.sh space-invaders
./bucket_publish_private.sh mobile
```

### No space left in Cloud Shell

The cloud Shell has a limit of 5GB. It can be full with such test.
First try to understand where the space is taken.

```bash
find . ! -name . -prune -type d -exec du -sh {} + | sort -h
```

Then delete the one that are not used anymore.

**Please proceed to the [next lab](#next).**

## Acknowledgements

- **Author**
    - Marc Gueury, AI Agents Black Belt
