// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {GitLabSandbox} from './gitlab-sandbox.js';
import {defineReleaseScenarios} from './scenarios.js';

defineReleaseScenarios('GitLab', GitLabSandbox.fromEnv(process.env));
