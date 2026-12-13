import { awscdk, github, javascript } from 'projen';
const project = new awscdk.AwsCdkConstructLibrary({
  author: 'Kazuho CryerShinozuka',
  authorAddress: 'malaysia.cryer@gmail.com',
  cdkVersion: '2.143.0',
  defaultReleaseBranch: 'main',
  packageManager: javascript.NodePackageManager.YARN_CLASSIC,
  githubOptions: {
    pullRequestLintOptions: {
      trigger: github.PullRequestLintTrigger.PULL_REQUEST,
    },
  },
  workflowNodeVersion: '26',
  jsiiVersion: '~6.0.0',
  name: 'cdk-node-ec2-instance',
  projenrcTs: true,
  repositoryUrl: 'https://github.com/badmintoncryer/cdk-node-ec2-instance.git',
  description: 'CDK construct library for creating an EC2 instance with Node.js installed',
  keywords: ['aws', 'cdk', 'ec2', 'nodejs', 'aws-cdk'],
  gitignore: ['*.js', '*.d.ts', '!test/.*.snapshot/**/*', '.tmp'],
  // deps: [],                /* Runtime dependencies of this module. */
  devDeps: [
    '@aws-cdk/integ-runner@2.143.0-alpha.0',
    '@aws-cdk/integ-tests-alpha@2.143.0-alpha.0',
    '@open-constructs/aws-cdk',
  ],
  releaseToNpm: true,
  packageName: 'cdk-node-ec2-instance',
  publishToPypi: {
    distName: 'node-ec2-instance',
    module: 'node_ec2_instance',
  },
});
project.projectBuild.testTask.exec(
  'yarn tsc -p test/tsconfig.json --noEmit false --outDir . && yarn integ-runner',
);
project.synth();