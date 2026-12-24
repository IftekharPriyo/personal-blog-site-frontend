/**
 * Short handwritten notes shown beside articles on the homepage, keyed by
 * article slug. Articles without a note still appear.
 */
export const notebookNotes: Record<string, string | undefined> = {
  "you-finished-coding-now-what": "Start here if servers sound scary.",
  "deploying-your-first-node-js-app-to-aws-ec2":
    "npm run start isn’t enough. PM2 keeps the app running.",
  "making-your-ec2-app-production-ready-with-nginx":
    "This is how you get rid of :3000.",
  "why-does-chrome-say-not-secure-securing-your-website-with-https":
    "Good news: the certificate is free.",
  "github-actions-for-beginners-automatically-deploying-to-ec2":
    "Connect, pull, build, restart. Now it’s one push.",
};
