// external imports

// internal imports
import type { FacebookClientSDKRegistryOptions } from '../../../declarations/vendor/facebook/facebook_base_client_declarations';
import { FACEBOOK_GRAPH_API_DEFAULT_VERSION } from '../../../constants/net/api/facebook/facebook_common_constants';

import FacebookClientSDKRegistry from '../../../registers/facebook/facebook_client_sdk_registry';
import { defaultTo } from '../../../utils/misc/functional_utils';

// implementation
abstract class FacebookAPIClientAbstractFacade {
    protected getFacebookClientOptions(): FacebookClientSDKRegistryOptions {
        const fbServerRegistry = FacebookClientSDKRegistry.getInstance();
        fbServerRegistry.init();

        return fbServerRegistry.options;
    }

    protected getDefaultAPIVersion(): string {
        return defaultTo(FACEBOOK_GRAPH_API_DEFAULT_VERSION)(this.getFacebookClientOptions().version);
    }
}

// exports
export default FacebookAPIClientAbstractFacade;