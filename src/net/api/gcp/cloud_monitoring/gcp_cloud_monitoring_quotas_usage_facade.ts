// external imports
import {} from '@google-cloud/monitoring';

// internal imports

// implementation
class GCPCloudMonitoringQuotasUsageFacade {
    /**
     * A project name / project number
     */
    protected parent: string;

    /**
     * Instance of the Google quota client
     */
    protected cloudQuotasClient;
}

// exports