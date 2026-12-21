# Build with Codex in ChatGPT Desktop

<img src="../../0-intro/images/codex-desktop.png" alt="ChatGPT Desktop with Codex open" width="50%">

## Introduction

Build the same three exercises as Lab 2 using Codex in ChatGPT Desktop. You will create a Hello World page, build and refine the *Orbital Defense* arcade game, and build a mobile restaurant ordering app. Open the generated files in your browser to test them on your computer.

Estimated time: 30 min

### Objectives

- Start a Codex chat in a local project.
- Generate and test a web page, an arcade game, and a mobile app.
- Review a plan before asking Codex to implement it.

### Prerequisites

- A Mac or Windows computer and a ChatGPT account with access to Codex and local projects.

## Task 1: Set Up ChatGPT Desktop

1. Download [ChatGPT Desktop](https://chatgpt.com/download/), open it, and sign in with your ChatGPT account. Select **Codex** from the app menu. [ChatGPT Desktop and Codex](https://help.openai.com/en/articles/20001276-moving-to-the-new-chatgpt-desktop-app)
2. In Finder or File Explorer, create a folder named `vibe-codex-desktop`. Inside it, create three empty folders named `hello`, `space-invaders`, and `mobile`.
3. Open `hello` as a local folder in Codex and start a new chat. In the **Work in** menu, select **This computer** if the menu appears. Use the same steps to open each exercise folder when you move to the next task. [Codex environments](https://learn.chatgpt.com/docs/environments/modes)

## Task 2: Hello World

1. In the `hello` chat, give Codex this prompt.

    > Create an `index.html` in the current directory. Make a responsive page with the heading “Hello from ChatGPT Desktop!” and a button labeled “Change greeting” that changes the greeting when clicked. Keep everything in one file using HTML, CSS, and JavaScript.

2. Review `hello/index.html` in Codex. In Finder or File Explorer, open the file in your browser. Verify the heading, then click **Change greeting** and check that the text changes.

    ![Hello World page after clicking Change greeting](../2-hello-game/images/codex-hello-world.jpg)

    [Open the finished Hello World example](../2-hello-game/files/examples/hello/index.html).

## Task 3: Orbital Defense

1. Open `space-invaders` in Codex, start a local chat, and give Codex this prompt.

    > Build an original browser arcade shooter called Orbital Defense. The player moves a ship left and right along the bottom of the screen and fires at waves of aliens. Enemies advance in formations, descend toward the player, and fire back. Give the player destructible shields, three lives, a score, and a restart button. Make later waves faster. Use the arrow keys and Space on a keyboard, and add onscreen move and fire buttons for touch. Create original ships, enemies, visuals, and wave layouts. Put the game in `site/index.html`, `site/assets/styles.css`, and `site/assets/app.js`. Load both assets using paths relative to the HTML page.

2. Review the generated files and open `space-invaders/site/index.html` in your browser. Start the game and try the keyboard and onscreen controls. Shoot an alien to check that the score increases. Take a hit to verify that you lose a life, then restart and confirm that the score and lives reset.

    ![Orbital Defense showing the alien formation and shields during play](../2-hello-game/images/codex-orbital-defense.jpg)

    [Play the Orbital Defense example in your browser](../2-hello-game/files/examples/space-invaders/index.html). Use the onscreen arrow and fire buttons on a phone.

## Task 4: Orbital Defense: Plan and Build

1. Return to the game chat and ask Codex to plan an improvement.

    > Review Orbital Defense and propose a plan to add or refine pause and resume controls for both keyboard and touch players. Keep the current score and ship position when the player resumes. Wait for my approval before editing files.

2. Review the plan and answer any questions. When ready, approve it and ask Codex to implement the changes.
3. Reload the local game. Score a hit, then pause and resume. Verify that the score and ship position are preserved.

## Task 5: Mobile App: Plan and Build

1. Open `mobile` in Codex, start a local chat, and give Codex this prompt.

    > Plan a mobile-first restaurant ordering app in `site/index.html`, `site/assets/styles.css`, and `site/assets/app.js`. Show a restaurant menu with categories, item names, and prices. Let diners add items to an order, change quantities, remove items, and see the updated total. Add a review step and a confirmation screen for a simulated order. Keep the confirmation screen hidden and out of the way on initial load and throughout menu browsing, cart editing, and order review. Make sure CSS preserves its hidden state. Show it only after the diner submits the simulated order. Hide it again and clear the cart when the diner starts a new order. Keep everything in the browser and use paths relative to `index.html` for the assets. Wait for my approval before creating files.

2. Review the plan and answer any questions. When ready, approve it and ask Codex to build the app. Review the generated files.
3. Open `mobile/site/index.html` in your browser and narrow the window to check the mobile layout. Verify that the menu is usable and the confirmation screen is hidden. Add two items, change a quantity, and remove an item. Verify that the total updates and that the confirmation screen stays hidden during review. Submit the simulated order and check that the confirmation appears. Start a new order and verify that the confirmation disappears and the cart is empty.

    ![Mobile restaurant ordering app showing the menu and order total](../2-hello-game/images/codex-restaurant.png)

    [Open the restaurant ordering example in your browser](../2-hello-game/files/examples/mobile/index.html). The example simulates an order and does not send it to a restaurant.

## Acknowledgements

- **Author**
    - Marc Gueury, AI Agents Black Belt
