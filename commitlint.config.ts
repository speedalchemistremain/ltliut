// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import {RuleConfigSeverity, type UserConfig} from '@commitlint/types';

const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'subject-case': [RuleConfigSeverity.Error, 'always', 'sentence-case'],
  },
};

export default config;
