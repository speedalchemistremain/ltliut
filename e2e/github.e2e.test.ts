// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {GitHubSandbox} from './github-sandbox.js';
import {defineReleaseScenarios} from './scenarios.js';

defineReleaseScenarios('GitHub', GitHubSandbox.fromEnv(process.env));
