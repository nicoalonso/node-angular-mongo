import { Configuration } from './configuration';
import { getDevConfig } from './environments/dev';

export default (): Configuration => {
  return getDevConfig();
};
