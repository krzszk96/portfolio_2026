import { execSync } from 'node:child_process';

const STACK = 'portfolio-2026';
const REGION = 'eu-north-1';
const BUILD_DIR = 'dist/portfolio_2026/browser';
const HASHED = ['*.js', '*.css', 'media/*'];

const run = (command) => execSync(command, { stdio: 'inherit' });
const read = (command) => execSync(command, { encoding: 'utf8' });

const outputs = JSON.parse(
  read(
    `aws cloudformation describe-stacks --stack-name ${STACK} --region ${REGION} --query "Stacks[0].Outputs" --output json`,
  ),
);
const output = (key) => outputs.find((item) => item.OutputKey === key)?.OutputValue;
const bucket = output('BucketName');
const distributionId = output('CloudFrontDistributionId');
if (!bucket || !distributionId) {
  console.error(
    `Stack ${STACK} has no BucketName / CloudFrontDistributionId output. Run npm run backend:deploy first.`,
  );
  process.exit(1);
}

run('npx ng build');

const include = HASHED.map((pattern) => `--include "${pattern}"`).join(' ');
const exclude = HASHED.map((pattern) => `--exclude "${pattern}"`).join(' ');
// Old hashed files stay for open tabs; a hashed name changes with its content, so --size-only skips the rest.
run(
  `aws s3 sync ${BUILD_DIR} s3://${bucket} --exclude "*" ${include} --size-only --cache-control "public, max-age=31536000, immutable" --region ${REGION}`,
);
run(
  `aws s3 sync ${BUILD_DIR} s3://${bucket} ${exclude} --cache-control "no-cache" --delete --region ${REGION}`,
);
// Unhashed files (index.html, assets/*, favicon) may already sit in the edge cache.
run(
  `aws cloudfront create-invalidation --distribution-id ${distributionId} --paths "/*" --query "Invalidation.Id" --output text`,
);

console.log(`Deployed to https://${output('CloudFrontURL')}`);
