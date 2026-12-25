# sis-workers

Cloudflare Workers for Songwriters in Seattle.

## sis-list-forward

Forwards mail sent to the organization's role addresses. The recipients are in Workers KV and managed in `songwritersinseattle/sis-infra` (`email_forwarding.tf`): to change them, edit that file and run `tofu apply`. No deploy is needed. A new recipient must also be a verified destination address in Cloudflare Email Routing.

## Deploying

Merging to `main` starts the Deploy workflow. Once its checks pass, it waits for approval: open the run in the Actions tab, choose "Review deployments" and approve `production`. After it deploys, send a test message to the `worker-test` address.

The `production` environment and its Cloudflare token are managed in `songwritersinseattle/sis-infra` (`sis_workers.tf`).

## Commands

    yarn install
    yarn typecheck
    yarn test
    yarn deploy
    yarn tail

Wrangler authenticates with `CLOUDFLARE_API_TOKEN` if it is set, or else with `yarn wrangler login`. If a command fails with an authentication error, the token lacks a permission: unset it and log in instead.
