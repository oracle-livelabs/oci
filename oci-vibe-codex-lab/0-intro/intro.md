# Introduction

### Objectives

This workshop introduces *Vibe Coding*, a development workflow in which you describe what you want to build in natural language, review the generated code, and refine it through follow-up prompts.

You will use Codex CLI in OCI Cloud Shell with an API key for your chosen model provider. The default configuration uses the OpenAI API. You can also use an instructor-provided compatible gateway or an OCI Generative AI project with a model that supports the Responses API.

Estimated Workshop Time: 60 minutes

### What You Will Learn

- Install and authenticate Codex CLI in OCI Cloud Shell.
- Generate a Hello World page and publish it from a private OCI Object Storage bucket.
- Plan, build, and test an arcade game and a mobile restaurant ordering app.
- Use a Codex skill to publish an exercise with a time-limited, read-only link.

### Lab 1: Installation

Prepare your OCI compartment, verify Cloud Shell network access, and check that you have permission to publish to Object Storage. Create a project API key through your organization’s OpenAI API contract or set up your own OpenAI API access. If you use the OCI Responses API, prepare an OCI Generative AI API key and project OCID.

![OCI Cloud Shell with Public Network access](images/cloud-shell-public-network.png)

### Lab 2: Vibe Coding

Install Codex CLI and create a Hello World page. Then try the *Orbital Defense* arcade game and a mobile restaurant ordering app. Publish each exercise from a private bucket and verify it in your browser.

![Published Hello World page built with Codex](images/codex-hello-world.jpg)

## About This Workshop

You will use one Cloud Shell session for the exercises and OCI Object Storage to share the results.

**Please proceed to the [next lab](#next).**

## Acknowledgements

- **Author**
    - Marc Gueury, AI Agents Black Belt
