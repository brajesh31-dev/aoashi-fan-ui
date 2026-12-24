# Substitution Queue: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/INSTALLATION.md)), then open `substitution-queue/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Reject a duplicate Ren, prioritize Hiro and complete the front item.

Expected: `Hiro completed` at `#status`. See [scenario syntax](https://github.com/brajesh31-dev/aoashi-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Add Ren twice (one). Choose Hiro and Add. Move up Hiro, Complete: status Hiro completed and Ren remains. Complete Ren; queue zero and Complete disabled. A name can be added again after completion.

Native reserve selection and named Move up controls; first disabled. Rebuilt dynamic buttons may lose focus; inspect next Tab. Status text identifies completed name.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real substitutions, match feed, export or notification.
