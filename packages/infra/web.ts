export const website = new sst.aws.SvelteKit("Website", {
  path: "packages/frontend",
  domain: {
    name: "lunchbox.michaelcuneo.com.au"
  }
});
